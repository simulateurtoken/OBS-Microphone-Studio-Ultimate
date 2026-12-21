using System.ComponentModel;
using System.Reflection;
using System.Runtime.InteropServices;
using System.Security.Cryptography;
using System.Security.Principal;
using System.Text;
using System.Text.Json;

internal record PackageFile(string name, string sha256);
internal record Package(string catalog, PackageFile[] files);

internal static class Program {
    const string Title="Microphone Studio — pilote audio";
    static Stream Open(string name)=>typeof(Program).Assembly.GetManifestResourceStream("OMS.Driver."+name)
      ?? throw new InvalidDataException("Paquet approuvé absent.");
    [STAThread]
    static int Main(string[] args) {
        if(args.SequenceEqual(new[]{"--self-test"})) {
            try {using var s=Open("driver-package.json");return 2;}catch(InvalidDataException){return 0;}
        }
        try {
            bool uninstall=args.SequenceEqual(new[]{"--uninstall"});
            if(args.Length!=0&&!uninstall) throw new InvalidOperationException("Option non prise en charge.");
            if(!OperatingSystem.IsWindowsVersionAtLeast(10,0,22000)||!Environment.Is64BitOperatingSystem||!Environment.Is64BitProcess)
                throw new InvalidOperationException("Ce candidat cible Windows 11 x64.");
            using var self=WindowsIdentity.GetCurrent();
            if(!new WindowsPrincipal(self).IsInRole(WindowsBuiltInRole.Administrator))
                throw new InvalidOperationException("Autorisation Windows administrateur nécessaire.");
            // The public bundle independently verifies the signature of this launcher.
            // This program is not an alternative to the signed bundle.
            Trust.Verify(Environment.ProcessPath??throw new InvalidOperationException("Chemin inconnu"));
            using var manifest=Open("driver-package.json");
            var pkg=JsonSerializer.Deserialize<Package>(manifest)??throw new InvalidDataException("Manifeste absent");
            if(pkg.files==null||pkg.files.Length!=3||pkg.files.Any(x=>x==null||!ValidName(x.name)||x.sha256?.Length!=64||!x.sha256.All(Uri.IsHexDigit))||
               pkg.files.Select(x=>x.name).Distinct(StringComparer.OrdinalIgnoreCase).Count()!=3||
               pkg.files.Count(x=>x.name.EndsWith(".inf",StringComparison.OrdinalIgnoreCase))!=1||
               pkg.files.Count(x=>x.name.Equals("OmsAudio.sys",StringComparison.OrdinalIgnoreCase))!=1||
               pkg.files.Count(x=>x.name.Equals("OmsAudio.cat",StringComparison.OrdinalIgnoreCase))!=1||
               !pkg.catalog.Equals("OmsAudio.cat",StringComparison.OrdinalIgnoreCase))
                throw new InvalidDataException("Le paquet OMS attendu n'est pas valide.");
            if(uninstall) {
                if(MessageBox.Show("Retirer uniquement le périphérique virtuel OMS de cette version ? Fermez les applications audio avant de continuer. Aucun périphérique physique ne sera supprimé.",Title,MessageBoxButtons.OKCancel,MessageBoxIcon.Question)!=DialogResult.OK)return 1;
                return RootDevice.Uninstall(pkg.files.Single(x=>x.name.EndsWith(".inf",StringComparison.OrdinalIgnoreCase)).sha256);
            }
            if(MessageBox.Show("Installer le microphone virtuel OMS signé ? Cette opération ne change pas les périphériques audio par défaut.",Title,MessageBoxButtons.OKCancel,MessageBoxIcon.Question)!=DialogResult.OK)return 1;
            var temp=Directory.CreateTempSubdirectory("OMS-driver-");
            var locked=new List<FileStream>();
            try {
                foreach(var f in pkg.files) {
                    var path=Path.Combine(temp.FullName,f.name);
                    using(var src=Open(f.name))
                    using(var dest=new FileStream(path,FileMode.CreateNew,FileAccess.Write,FileShare.None))src.CopyTo(dest);
                    var handle=new FileStream(path,FileMode.Open,FileAccess.Read,FileShare.Read);
                    locked.Add(handle);
                    var hash=Convert.ToHexString(SHA256.HashData(handle));
                    if(!hash.Equals(f.sha256,StringComparison.OrdinalIgnoreCase))throw new InvalidDataException("Intégrité du paquet invalide.");
                }
                var inf=Path.Combine(temp.FullName,pkg.files.Single(x=>x.name.EndsWith(".inf",StringComparison.OrdinalIgnoreCase)).name);
                var result=RootDevice.Install(inf);
                MessageBox.Show(result==3010?"Le pilote a été installé. Redémarrage nécessaire.":"Le système a accepté l'installation. Vérifiez la présence des deux périphériques OMS.",Title);
                return result;
            } finally {foreach(var h in locked)h.Dispose();try{temp.Delete(true);}catch{}}
        }catch(Exception e){MessageBox.Show("Installation arrêtée : "+e.Message,Title,MessageBoxButtons.OK,MessageBoxIcon.Error);return 1;}
    }
    static bool ValidName(string? n)=>n!=null&&System.Text.RegularExpressions.Regex.IsMatch(n,@"\A[A-Za-z0-9_-]+\.(sys|inf|cat)\z",System.Text.RegularExpressions.RegexOptions.IgnoreCase);
}

internal static class RootDevice {
    const string HardwareId=@"ROOT\OMSVirtualAudio";
    const uint SpdrpHardwareId=1, RegMultiSz=7, DicdGenerateId=1, DifRegisterDevice=0x19, DifRemove=5;
    const int ErrorNoMoreItems=259, ErrorInvalidData=13;
    static readonly IntPtr InvalidHandle=new(-1);
    [StructLayout(LayoutKind.Sequential)] struct DevInfo {public uint cbSize;public Guid classGuid;public uint devInst;public IntPtr reserved;}
    static DevInfo NewInfo()=>new(){cbSize=(uint)Marshal.SizeOf<DevInfo>()};
    static Win32Exception Failure(string action)=>new(Marshal.GetLastWin32Error(),action);
    static List<DevInfo> FindOmsDevices(IntPtr set) {
        var devices=new List<DevInfo>();
        for(uint index=0;;index++) {
            var info=NewInfo();
            if(!SetupDiEnumDeviceInfo(set,index,ref info)) {
                if(Marshal.GetLastWin32Error()==ErrorNoMoreItems)break;
                throw Failure("Lecture du périphérique");
            }
            var buffer=new byte[65536];
            if(!SetupDiGetDeviceRegistryPropertyW(set,ref info,SpdrpHardwareId,out uint type,buffer,(uint)buffer.Length,out uint size)){
                if(Marshal.GetLastWin32Error()==ErrorInvalidData)continue;
                throw Failure("Lecture de l'identifiant matériel");
            }
            if(type!=RegMultiSz||size>buffer.Length||size%2!=0)continue;
            if(Encoding.Unicode.GetString(buffer,0,(int)size).Split('\0').Any(x=>x.Equals(HardwareId,StringComparison.OrdinalIgnoreCase)))devices.Add(info);
        }
        if(devices.Count>1)throw new InvalidOperationException("Plusieurs périphériques OMS présents ; aucune modification.");
        return devices;
    }
    [StructLayout(LayoutKind.Sequential)] struct DevPropKey {public Guid fmtid;public uint pid;}
    static string ReadPublishedInf(IntPtr set,ref DevInfo device) {
        var key=new DevPropKey{fmtid=new Guid("a8b865dd-2e3d-4094-ad97-e593a70c75d6"),pid=5};
        var bytes=new byte[1024];
        if(!SetupDiGetDevicePropertyW(set,ref device,ref key,out uint type,bytes,(uint)bytes.Length,out uint size,0))
            throw Failure("Nom du paquet installé indisponible");
        if(type!=0x12||size<2||size>bytes.Length||size%2!=0)
            throw new InvalidDataException("Propriété INF inattendue.");
        var name=Encoding.Unicode.GetString(bytes,0,(int)size).TrimEnd('\0');
        if(!System.Text.RegularExpressions.Regex.IsMatch(name,@"\Aoem[0-9]{1,10}\.inf\z",System.Text.RegularExpressions.RegexOptions.IgnoreCase))
            throw new InvalidDataException("Nom INF publié inattendu.");
        return name;
    }
    internal static int Uninstall(string expectedInfHash) {
        const string title="Microphone Studio — désinstallation du pilote";
        var media=new Guid("4d36e96c-e325-11ce-bfc1-08002be10318");
        IntPtr set=SetupDiGetClassDevsW(ref media,null,IntPtr.Zero,0);
        if(set==InvalidHandle)throw Failure("Énumération des périphériques");
        try {
            var devices=FindOmsDevices(set);
            if(devices.Count==0) {
                MessageBox.Show("Aucun périphérique OMS trouvé. Le nettoyage éventuel du magasin de pilotes n'a pas été effectué.",title);
                return 1;
            }
            var device=devices[0];
            string published=ReadPublishedInf(set,ref device);
            string path=Path.Combine(Environment.GetFolderPath(Environment.SpecialFolder.Windows),"INF",published);
            using(var file=new FileStream(path,FileMode.Open,FileAccess.Read,FileShare.Read)) {
                if(!Convert.ToHexString(SHA256.HashData(file)).Equals(expectedInfHash,StringComparison.OrdinalIgnoreCase))
                    throw new InvalidDataException("Le pilote installé n'est pas cette version OMS. Aucune suppression.");
                if(!DiUninstallDevice(IntPtr.Zero,set,ref device,0,out bool reboot))
                    throw Failure("Windows n'a pas confirmé le retrait du périphérique OMS");
                if(reboot) {
                    MessageBox.Show("Retrait du périphérique demandé. Redémarrage nécessaire ; le paquet reste dans le magasin de pilotes.",title);
                    return 3010;
                }
            }
            // No FORCE. Windows refuses to delete a package still in use.
            if(!SetupUninstallOEMInfW(published,0,IntPtr.Zero)) {
                var error=Marshal.GetLastWin32Error();
                MessageBox.Show("Périphérique retiré, mais Windows a conservé le paquet (code "+error+"). Aucun retrait forcé.",title);
                return 1;
            }
            MessageBox.Show("Windows a accepté le retrait du périphérique OMS et du paquet. Vérifiez le résultat dans les paramètres audio.",title);
            return 0;
        }finally{SetupDiDestroyDeviceInfoList(set);}
    }
    internal static int Install(string inf) {
        var media=new Guid("4d36e96c-e325-11ce-bfc1-08002be10318");
        IntPtr set=SetupDiGetClassDevsW(ref media,null,IntPtr.Zero,0); // all matching devices, including non-present
        if(set==InvalidHandle)throw Failure("Énumération des périphériques");
        var added=false;var registered=NewInfo();
        try {
            var count=FindOmsDevices(set).Count;
            if(count==0) {
                if(!SetupDiCreateDeviceInfoW(set,"OMSVirtualAudio",ref media,"Microphone Studio Virtual Audio",IntPtr.Zero,DicdGenerateId,ref registered))
                    throw Failure("Création du périphérique OMS");
                var ids=Encoding.Unicode.GetBytes(HardwareId+"\0\0");
                if(!SetupDiSetDeviceRegistryPropertyW(set,ref registered,SpdrpHardwareId,ids,(uint)ids.Length))
                    throw Failure("Identifiant matériel OMS");
                if(!SetupDiCallClassInstaller(DifRegisterDevice,set,ref registered))throw Failure("Enregistrement du périphérique OMS");
                added=true;
            }
            // No FORCE, no silent unsigned acceptance. Windows PnP selects and verifies the package.
            if(!UpdateDriverForPlugAndPlayDevicesW(IntPtr.Zero,HardwareId,inf,0,out bool reboot))throw Failure("Windows n'a pas accepté ce paquet");
            return reboot?3010:0;
        }catch {
            // Only rollback a device created by this invocation, never an existing device.
            if(added&&!SetupDiCallClassInstaller(DifRemove,set,ref registered))
                throw new InvalidOperationException("Installation échouée et retrait du nouveau périphérique non confirmé.");
            throw;
        }finally{SetupDiDestroyDeviceInfoList(set);}
    }
    [DllImport("setupapi.dll",CharSet=CharSet.Unicode,ExactSpelling=true,SetLastError=true)]static extern IntPtr SetupDiGetClassDevsW(ref Guid classGuid,string? enumerator,IntPtr hwnd,uint flags);
    [DllImport("setupapi.dll",SetLastError=true)]static extern bool SetupDiEnumDeviceInfo(IntPtr set,uint index,ref DevInfo info);
    [DllImport("setupapi.dll",CharSet=CharSet.Unicode,ExactSpelling=true,SetLastError=true)]static extern bool SetupDiGetDeviceRegistryPropertyW(IntPtr set,ref DevInfo info,uint property,out uint type,[Out]byte[] buffer,uint size,out uint required);
    [DllImport("setupapi.dll",CharSet=CharSet.Unicode,ExactSpelling=true,SetLastError=true)]static extern bool SetupDiCreateDeviceInfoW(IntPtr set,string name,ref Guid cls,string description,IntPtr parent,uint flags,ref DevInfo info);
    [DllImport("setupapi.dll",CharSet=CharSet.Unicode,ExactSpelling=true,SetLastError=true)]static extern bool SetupDiSetDeviceRegistryPropertyW(IntPtr set,ref DevInfo info,uint property,byte[] buffer,uint size);
    [DllImport("setupapi.dll",SetLastError=true)]static extern bool SetupDiCallClassInstaller(uint fn,IntPtr set,ref DevInfo info);
    [DllImport("setupapi.dll",SetLastError=true)]static extern bool SetupDiDestroyDeviceInfoList(IntPtr set);
    [DllImport("setupapi.dll",CharSet=CharSet.Unicode,ExactSpelling=true,SetLastError=true)]static extern bool SetupDiGetDevicePropertyW(IntPtr set,ref DevInfo info,ref DevPropKey key,out uint type,[Out]byte[] buffer,uint size,out uint required,uint flags);
    [DllImport("newdev.dll",ExactSpelling=true,SetLastError=true)]static extern bool DiUninstallDevice(IntPtr hwnd,IntPtr set,ref DevInfo info,uint flags,[MarshalAs(UnmanagedType.Bool)]out bool reboot);
    [DllImport("setupapi.dll",CharSet=CharSet.Unicode,ExactSpelling=true,SetLastError=true)]static extern bool SetupUninstallOEMInfW(string infName,uint flags,IntPtr reserved);
    [DllImport("newdev.dll",CharSet=CharSet.Unicode,ExactSpelling=true,SetLastError=true)]static extern bool UpdateDriverForPlugAndPlayDevicesW(IntPtr hwnd,string hardwareId,string inf,uint flags,[MarshalAs(UnmanagedType.Bool)]out bool reboot);
}
