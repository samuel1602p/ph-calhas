using System;
using System.Diagnostics;
using System.Drawing;
using System.IO;
using System.Net;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Text;
using System.Threading;
using System.Windows.Forms;

[assembly: AssemblyTitle("PH Calhas")]
[assembly: AssemblyDescription("Sistema de Orcamentos PH Calhas")]
[assembly: AssemblyCompany("PH Calhas")]
[assembly: AssemblyProduct("PH Calhas")]
[assembly: AssemblyCopyright("Copyright 2026")]
[assembly: ComVisible(false)]
[assembly: Guid("d3b07384-d113-4f44-9329-c70e0f80e812")]
[assembly: AssemblyVersion("1.0.0.0")]
[assembly: AssemblyFileVersion("1.0.0.0")]

namespace PHCalhasApp
{
    static class Program
    {
        private static HttpListener _listener;
        private static bool _running = true;
        private static string _baseDir;
        private const int Port = 48215;
        private static NotifyIcon _trayIcon;

        private static readonly object _logLock = new object();

        [STAThread]
        static void Main(string[] args)
        {
            AppDomain.CurrentDomain.UnhandledException += (s, e) =>
            {
                Log("ERRO CRITICO: " + (e.ExceptionObject != null ? e.ExceptionObject.ToString() : "Desconhecido"));
            };

            Application.EnableVisualStyles();
            Application.SetCompatibleTextRenderingDefault(false);

            _baseDir = AppDomain.CurrentDomain.BaseDirectory;
            Log("==========================================");
            Log("Iniciando PH_Calhas.exe em: " + _baseDir);

            // Sempre encerrar instâncias antigas em execução para carregar a nova versão
            KillStaleInstances();

            _listener = new HttpListener();
            try
            {
                _listener.Prefixes.Add("http://localhost:" + Port + "/");
                _listener.Prefixes.Add("http://127.0.0.1:" + Port + "/");
                _listener.Start();
                Log("HttpListener iniciado com sucesso na porta " + Port);
            }
            catch (Exception ex)
            {
                Log("Falha ao iniciar HttpListener: " + ex.Message);
                OpenAppWindow();
                return;
            }

            Thread listenerThread = new Thread(ListenLoop);
            listenerThread.IsBackground = true;
            listenerThread.Start();

            // Configurar ícone na bandeja do sistema (System Tray)
            SetupTrayIcon();

            // Abrir a janela do aplicativo
            OpenAppWindow();

            // Executar loop de eventos
            Application.Run();

            _running = false;
            try { _listener.Stop(); } catch { }
            Log("PH_Calhas.exe finalizado com sucesso.");
        }

        private static void KillStaleInstances()
        {
            try
            {
                int currentPid = Process.GetCurrentProcess().Id;
                foreach (Process p in Process.GetProcessesByName("PH_Calhas"))
                {
                    if (p.Id != currentPid)
                    {
                        Log("Encerrando instancia anterior/stale PID: " + p.Id);
                        p.Kill();
                        p.WaitForExit(1000);
                    }
                }
            }
            catch { }
        }

        private static void SetupTrayIcon()
        {
            try
            {
                _trayIcon = new NotifyIcon();
                _trayIcon.Text = "PH Calhas.com - Sistema de Orçamentos";

                // Tentar carregar ícone do disco ou do recurso embutido
                byte[] icoBytes = GetFileBytes("assets/app.ico");
                if (icoBytes != null && icoBytes.Length > 0)
                {
                    using (MemoryStream ms = new MemoryStream(icoBytes))
                    {
                        _trayIcon.Icon = new Icon(ms);
                    }
                }
                else
                {
                    _trayIcon.Icon = SystemIcons.Application;
                }

                ContextMenu menu = new ContextMenu();
                menu.MenuItems.Add("Abrir PH Calhas", (s, e) => OpenAppWindow());
                menu.MenuItems.Add("-");
                menu.MenuItems.Add("Encerrar Aplicativo", (s, e) =>
                {
                    Log("Encerrado pelo menu da bandeja.");
                    if (_trayIcon != null) _trayIcon.Visible = false;
                    Application.Exit();
                });

                _trayIcon.ContextMenu = menu;
                _trayIcon.DoubleClick += (s, e) => OpenAppWindow();
                _trayIcon.Visible = true;
            }
            catch (Exception ex)
            {
                Log("Aviso ao configurar NotifyIcon: " + ex.Message);
            }
        }

        private static bool IsServerHealthy()
        {
            try
            {
                HttpWebRequest req = (HttpWebRequest)WebRequest.Create("http://127.0.0.1:" + Port + "/index.html");
                req.Timeout = 800;
                req.Method = "GET";
                using (HttpWebResponse resp = (HttpWebResponse)req.GetResponse())
                {
                    if (resp.StatusCode == HttpStatusCode.OK)
                    {
                        using (StreamReader reader = new StreamReader(resp.GetResponseStream(), Encoding.UTF8))
                        {
                            string content = reader.ReadToEnd();
                            if (content.IndexOf("PH Calhas", StringComparison.OrdinalIgnoreCase) >= 0)
                            {
                                return true;
                            }
                        }
                    }
                }
            }
            catch { }
            return false;
        }

        private static void OpenAppWindow()
        {
            string appUrl = "http://127.0.0.1:" + Port + "/index.html";
            string browserPath = FindBrowser();

            Log("Navegador: " + (browserPath ?? "Padrão do Sistema"));

            if (browserPath != null)
            {
                ProcessStartInfo psi = new ProcessStartInfo();
                psi.FileName = browserPath;
                psi.Arguments = "--app=\"" + appUrl + "\"";
                psi.UseShellExecute = false;
                try
                {
                    Process.Start(psi);
                    Log("Janela solicitada via --app no navegador.");
                    return;
                }
                catch (Exception ex)
                {
                    Log("Erro ao abrir navegador com --app: " + ex.Message);
                }
            }

            try
            {
                Process.Start(appUrl);
                Log("Janela aberta via navegador padrão.");
            }
            catch (Exception ex)
            {
                Log("Erro ao abrir appUrl: " + ex.Message);
            }
        }

        private static string FindBrowser()
        {
            string[] chromePaths = new string[]
            {
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), @"Google\Chrome\Application\chrome.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), @"Google\Chrome\Application\chrome.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), @"Google\Chrome\Application\chrome.exe")
            };
            foreach (string p in chromePaths)
            {
                if (File.Exists(p)) return p;
            }

            string[] edgePaths = new string[]
            {
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFilesX86), @"Microsoft\Edge\Application\msedge.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.ProgramFiles), @"Microsoft\Edge\Application\msedge.exe"),
                Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.LocalApplicationData), @"Microsoft\Edge\Application\msedge.exe")
            };
            foreach (string p in edgePaths)
            {
                if (File.Exists(p)) return p;
            }

            return null;
        }

        private static void ListenLoop()
        {
            while (_running)
            {
                try
                {
                    HttpListenerContext context = _listener.GetContext();
                    ThreadPool.QueueUserWorkItem(ProcessRequest, context);
                }
                catch
                {
                    if (!_running) break;
                }
            }
        }

        private static void ProcessRequest(object state)
        {
            HttpListenerContext context = (HttpListenerContext)state;
            try
            {
                string path = context.Request.Url.AbsolutePath;

                if (path == "/api/ping" || path == "/api/heartbeat")
                {
                    byte[] pong = Encoding.UTF8.GetBytes("{\"status\":\"ok\"}");
                    context.Response.ContentType = "application/json";
                    context.Response.ContentLength64 = pong.Length;
                    context.Response.OutputStream.Write(pong, 0, pong.Length);
                    context.Response.Close();
                    return;
                }

                if (string.IsNullOrEmpty(path) || path == "/")
                {
                    path = "/index.html";
                }

                string relativePath = path.TrimStart('/', '\\').Replace('/', Path.DirectorySeparatorChar);
                
                // Obter dados: primeiro verifica arquivo no disco, depois recurso embutido
                byte[] data = GetFileBytes(relativePath);

                if (data == null)
                {
                    Log("404 Arquivo não encontrado: " + relativePath);
                    context.Response.StatusCode = 404;
                    byte[] notFound = Encoding.UTF8.GetBytes("Arquivo nao encontrado: " + relativePath);
                    context.Response.ContentType = "text/plain; charset=utf-8";
                    context.Response.OutputStream.Write(notFound, 0, notFound.Length);
                    context.Response.Close();
                    return;
                }

                context.Response.StatusCode = 200;
                context.Response.ContentType = GetMimeType(relativePath);
                context.Response.ContentLength64 = data.Length;
                context.Response.AddHeader("Cache-Control", "no-cache, no-store, must-revalidate");
                context.Response.AddHeader("Access-Control-Allow-Origin", "*");
                context.Response.OutputStream.Write(data, 0, data.Length);
                context.Response.Close();
            }
            catch (Exception ex)
            {
                Log("Erro ao processar requisicao: " + ex.Message);
            }
        }

        private static byte[] GetFileBytes(string relativePath)
        {
            string normalizedRel = relativePath.Replace('/', Path.DirectorySeparatorChar);

            // 1. Tentar ler do arquivo físico no disco local
            try
            {
                string localFilePath = Path.GetFullPath(Path.Combine(_baseDir, normalizedRel));
                if (localFilePath.StartsWith(_baseDir, StringComparison.OrdinalIgnoreCase) && File.Exists(localFilePath))
                {
                    return File.ReadAllBytes(localFilePath);
                }
            }
            catch { }

            // 2. Se não existir no disco, tentar recurso embutido no .exe
            try
            {
                string resName = relativePath.Replace('\\', '/').TrimStart('/');
                Assembly asm = Assembly.GetExecutingAssembly();

                using (Stream s = asm.GetManifestResourceStream(resName))
                {
                    if (s != null)
                    {
                        byte[] buf = new byte[s.Length];
                        s.Read(buf, 0, buf.Length);
                        return buf;
                    }
                }

                foreach (string name in asm.GetManifestResourceNames())
                {
                    if (string.Equals(name, resName, StringComparison.OrdinalIgnoreCase) ||
                        string.Equals(name, resName.Replace('/', '.'), StringComparison.OrdinalIgnoreCase))
                    {
                        using (Stream s = asm.GetManifestResourceStream(name))
                        {
                            if (s != null)
                            {
                                byte[] buf = new byte[s.Length];
                                s.Read(buf, 0, buf.Length);
                                return buf;
                            }
                        }
                    }
                }
            }
            catch { }

            return null;
        }

        private static string GetMimeType(string path)
        {
            string ext = Path.GetExtension(path).ToLowerInvariant();
            switch (ext)
            {
                case ".html": return "text/html; charset=utf-8";
                case ".css": return "text/css; charset=utf-8";
                case ".js": return "application/javascript; charset=utf-8";
                case ".json": return "application/json; charset=utf-8";
                case ".png": return "image/png";
                case ".jpg":
                case ".jpeg": return "image/jpeg";
                case ".svg": return "image/svg+xml";
                case ".ico": return "image/x-icon";
                default: return "application/octet-stream";
            }
        }

        private static void Log(string msg)
        {
            try
            {
                lock (_logLock)
                {
                    string logPath = Path.Combine(Path.GetTempPath(), "ph_calhas_app.log");
                    using (FileStream fs = new FileStream(logPath, FileMode.Append, FileAccess.Write, FileShare.ReadWrite))
                    using (StreamWriter sw = new StreamWriter(fs, Encoding.UTF8))
                    {
                        sw.WriteLine("[{0:yyyy-MM-dd HH:mm:ss}] {1}", DateTime.Now, msg);
                        sw.Flush();
                    }
                }
            }
            catch { }
        }
    }
}
