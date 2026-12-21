using System.Diagnostics;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Security.Cryptography.X509Certificates;
using System.Text.Json;

internal sealed record Payload(string sha256, string certSha256);
internal sealed record Manifest(Payload app, Payload driver);
internal static class Program
{
    const string Title = "Microphone Studio Ultimate — installation";
    static readonly Assembly Assembly = typeof(Program).Assembly;
    static Stream Resource(string name) => Assembly.GetManifestResourceStream("OMS."+name)
        ?? throw new InvalidDataException("Le paquet ne contient pas les composants signés.");

    [STAThread]
    public static int Main(string[] args)
    {
        if(args.SequenceEqual(new[]{"--self-test"})) {
            // Development check only. Never starts an installer.
            try {
                using var f=Resource("bundle.json");
                return 2;  // test is allowed only on a build without payload
            } catch(InvalidDataException) { }
            try {
                Trust.Verify(Environment.ProcessPath!);
                return 3; // CI build is intentionally unsigned, so validation must reject it.
            } catch(InvalidDataException) { return 0; }
        }
        try {
            // An unsigned outer launcher is not a distributable product.
            Trust.Verify(Environment.ProcessPath ?? throw new InvalidOperationException("Chemin inconnu"));
            using var manifestStream=Resource("bundle.json");
            var manifest=JsonSerializer.Deserialize<Manifest>(manifestStream)
                ?? throw new InvalidDataException("Manifeste absent");
            Validate(manifest.app); Validate(manifest.driver);
            if(MessageBox.Show("Installer l’application et le pilote audio virtuel ? Le pilote nécessite une autorisation administrateur Windows. Aucune protection Windows ne sera désactivée.",Title,MessageBoxButtons.OKCancel,MessageBoxIcon.Question)!=DialogResult.OK) return 1;
            var dir=Directory.CreateTempSubdirectory("OMS-Bundle-");
            try {
                string app=Extract(dir.FullName,"app-setup.exe"), driver=Extract(dir.FullName,"driver-setup.exe");
                // Hold read handles to prevent replacement/modification while verifying and launching.
                using var appFile=new FileStream(app,FileMode.Open,FileAccess.Read,FileShare.Read);
                using var driverFile=new FileStream(driver,FileMode.Open,FileAccess.Read,FileShare.Read);
                Check(app,appFile,manifest.app);
                Check(driver,driverFile,manifest.driver);
                int result=Run(app,false);
                if(result!=0){MessageBox.Show("Installation de l’application interrompue (code "+result+"). Le pilote n’a pas été lancé.",Title);return result;}
                // Driver has a separate, visible UAC prompt; do not silently elevate.
                Check(driver,driverFile,manifest.driver);
                result=Run(driver,true);
                if(result==3010){MessageBox.Show("L’installation signale qu’un redémarrage est nécessaire. Redémarrez Windows avant de vérifier le microphone virtuel.",Title);return 3010;}
                if(result!=0){MessageBox.Show("L’application a été installée, mais le pilote n’a pas confirmé son installation (code "+result+"). Les composants restent indépendants.",Title);return result;}
                MessageBox.Show("Les deux programmes d’installation ont terminé. Vérifiez la présence du microphone virtuel dans Windows, puis sélectionnez-le dans Discord ou OBS.",Title);
                return 0;
            } finally {try { dir.Delete(true); } catch { /* Windows may retain files temporarily. */ }}
        } catch(Exception e){MessageBox.Show("Installation arrêtée : "+e.Message,Title,MessageBoxButtons.OK,MessageBoxIcon.Error);return 1;}
    }
    static void Validate(Payload? p) {
        if(p is null||!IsHash(p.sha256)||!IsHash(p.certSha256)) throw new InvalidDataException("Empreintes attendues non configurées.");
    }
    static bool IsHash(string? value)=>value?.Length==64 && value.All(Uri.IsHexDigit);
    static string Extract(string dir,string name) {
        var path=Path.Combine(dir,name);
        using var source=Resource(name);
        using var file=new FileStream(path,FileMode.CreateNew,FileAccess.Write,FileShare.None);
        source.CopyTo(file);return path;
    }
    static void Check(string path,FileStream file,Payload p) {
        file.Position=0;string hash=Convert.ToHexString(SHA256.HashData(file));
        if(!hash.Equals(p.sha256,StringComparison.OrdinalIgnoreCase))throw new InvalidDataException("Empreinte du composant invalide.");
        Trust.Verify(path);
#pragma warning disable SYSLIB0057
        using var signer=new X509Certificate2(X509Certificate.CreateFromSignedFile(path));
#pragma warning restore SYSLIB0057
        string cert=signer.GetCertHashString(HashAlgorithmName.SHA256);
        if(!cert.Equals(p.certSha256,StringComparison.OrdinalIgnoreCase))throw new InvalidDataException("Certificat inattendu.");
    }
    static int Run(string file,bool elevate) {
        var cfg=new ProcessStartInfo(file){UseShellExecute=true,WorkingDirectory=Path.GetDirectoryName(file)!};
        if(elevate)cfg.Verb="runas";
        using var process=Process.Start(cfg) ?? throw new InvalidOperationException("Installation non lancée");
        process.WaitForExit();return process.ExitCode;
    }
}
internal static class Trust
{
    [StructLayout(LayoutKind.Sequential,CharSet=CharSet.Unicode)]
    struct FileInfo {public uint cbStruct;[MarshalAs(UnmanagedType.LPWStr)]public string path;public IntPtr handle,subject;}
    [StructLayout(LayoutKind.Sequential)]
    struct Data {
        public uint cbStruct;public IntPtr policy,sip;public uint ui,revocation,choice;
        public IntPtr file;public uint stateAction;public IntPtr state,url;public uint providerFlags,uiContext;public IntPtr signatureSettings;
    }
    [DllImport("wintrust.dll",ExactSpelling=true)]
    static extern int WinVerifyTrust(IntPtr hwnd,ref Guid action,ref Data data);
    internal static void Verify(string path) {
        var action=new Guid("00AAC56B-CD44-11d0-8CC2-00C04FC295EE");
        var f=new FileInfo{cbStruct=(uint)Marshal.SizeOf<FileInfo>(),path=path};
        var ptr=Marshal.AllocHGlobal(Marshal.SizeOf<FileInfo>());
        try {
            Marshal.StructureToPtr(f,ptr,false);
            var d=new Data{cbStruct=(uint)Marshal.SizeOf<Data>(),ui=2,revocation=1,choice=1,file=ptr,stateAction=1,providerFlags=0x80};
            int status;
            try {status=WinVerifyTrust(new IntPtr(-1),ref action,ref d);}
            finally {d.stateAction=2;WinVerifyTrust(new IntPtr(-1),ref action,ref d);}
            if(status!=0)throw new InvalidDataException("Signature Authenticode non approuvée (0x"+status.ToString("X8")+").");
        } finally {Marshal.DestroyStructure<FileInfo>(ptr);Marshal.FreeHGlobal(ptr);}
    }
}
