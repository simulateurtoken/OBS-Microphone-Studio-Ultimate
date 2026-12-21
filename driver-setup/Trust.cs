using System.Runtime.InteropServices;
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
