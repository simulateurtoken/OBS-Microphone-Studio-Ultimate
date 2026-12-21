"""Produce a private build tree over a pinned Microsoft sample.
No driver installation; upstream files and notices remain in the checkout.
Reject unexpected source layout. This is a compilation candidate, not a release."""
from pathlib import Path
import argparse, re, shutil

PIN="bc620750290b6bd463a8168ade5e54255ab9cac7"
HERE=Path(__file__).resolve().parent
def encoding(path):
    if path.exists() and path.read_bytes()[:2] in (b"\xff\xfe",b"\xfe\xff"):
        return "utf-16"
    return "utf-8-sig" if path.exists() and path.read_bytes()[:3]==b"\xef\xbb\xbf" else "utf-8"
def read(root,p): return (root/p).read_text(encoding=encoding(root/p))
def write(root,p,s): (root/p).write_text(s,encoding=encoding(root/p),newline="\n")
def one(s,a,b):
    if s.count(a)!=1: raise ValueError(f"anchor mismatch: {a[:90]}")
    return s.replace(a,b,1)
def section(s,a,b,replacement):
    x=s.index(a); y=s.index(b,x+len(a)); return s[:x]+replacement+s[y:]
def body(s,marker,content):
    # For verified upstream revision. Skip documentation before the opening brace.
    p=s.index(marker)
    start=s.index("\n{",p)+1
    depth=0
    for i in range(start,len(s)):
        if s[i]=='{':depth+=1
        elif s[i]=='}':
            depth-=1
            if depth==0:return s[:start]+"{\n"+content+"\n}"+s[i+1:]
    raise ValueError(marker)
def transform(root):
    p="Source/Inc/common.h";s=read(root,p)
    s=one(s,"#define HNSTIME_PER_MILLISECOND 10000","#include \"oms_cable.hpp\"\n#define HNSTIME_PER_MILLISECOND 10000")
    s=one(s,"DECLARE_INTERFACE_(IAdapterCommon, IUnknown)\n{","DECLARE_INTERFACE_(IAdapterCommon, IUnknown)\n{\n    virtual OmsCable* GetOmsCable() = 0;")
    write(root,p,s)
    p="Source/Main/common.cpp";s=read(root,p)
    s=one(s,"    private:\n        PSERVICEGROUP","    private:\n        OmsCable m_omsCable;\n        PSERVICEGROUP")
    s=one(s,"        ~CAdapterCommon();","        ~CAdapterCommon();\n        OmsCable* GetOmsCable() override;")
    s+="\n#pragma code_seg()\nOmsCable* CAdapterCommon::GetOmsCable() { return &m_omsCable; }\n"
    s=one(s,"    ASSERT(DeviceObject);","    ASSERT(DeviceObject);\n    m_omsCable.Init();")
    # Discard sample disk-recording subsystem including work items.
    s=one(s,"    CSaveData::DestroyWorkItems();","")
    s=section(s,"    CSaveData::SetDeviceObject(DeviceObject);","Done:","")
    write(root,p,s)
    p="Source/Main/minwavertstream.h";s=read(root,p)
    s=one(s,"    BOOLEAN                     m_bCapture;","    BOOLEAN                     m_bCapture;\n    bool                        m_omsProtected;")
    write(root,p,s)
    p="Source/Main/minwavertstream.cpp";s=read(root,p)
    s=one(s,"    m_bCapture = FALSE;","    m_bCapture = FALSE;\n    m_omsProtected = false;")
    s=one(s,"    m_ulPin = Pin_;","""    if (pWfEx->nChannels != 2 || pWfEx->nSamplesPerSec != 48000 ||
        pWfEx->wBitsPerSample != 16 || pWfEx->nBlockAlign != 4 ||
        pWfEx->nAvgBytesPerSec != 192000 ||
        (pWfEx->wFormatTag != WAVE_FORMAT_PCM && pWfEx->wFormatTag != WAVE_FORMAT_EXTENSIBLE))
        return STATUS_NO_MATCH;
    if (pWfEx->wFormatTag == WAVE_FORMAT_EXTENSIBLE &&
        (pWfEx->cbSize < sizeof(WAVEFORMATEXTENSIBLE)-sizeof(WAVEFORMATEX) ||
         !IsEqualGUIDAligned(reinterpret_cast<PWAVEFORMATEXTENSIBLE>(pWfEx)->SubFormat,KSDATAFORMAT_SUBTYPE_PCM) ||
         reinterpret_cast<PWAVEFORMATEXTENSIBLE>(pWfEx)->Samples.wValidBitsPerSample != 16))
        return STATUS_NO_MATCH;
    m_ulPin = Pin_;""")
    # Init no sine generator and no saving.
    start=s.index("    if (m_bCapture)\n",s.index("m_ulPin = Pin_;"))
    end=s.index("    // Register this stream.",start)
    s=s[:start]+"    // The OMS adapter owns the private PCM queue.\n\n"+s[end:]
    # Cancel callback before releasing stream's referenced miniport and resources.
    x=s.index("    if (m_pNotificationTimer)");y=s.index('    DPF_ENTER(("[CMiniportWaveRTStream::~',x)
    cancel=s[x:y];s=s[:x]+s[y:]
    a="    if (NULL != m_pMiniport)\n"
    s=one(s,a,cancel+"""    if(m_pMiniport && m_bUnregisterStream)
        m_pMiniport->m_pAdapterCommon->GetOmsCable()->State(this,m_bCapture!=FALSE,false,false);
"""+a)
    # Disable save-file branch in buffer allocation and STOP regardless of registry.
    s=section(s,"    if (!m_bCapture && (!g_DoNotCreateDataFiles))","    PHYSICAL_ADDRESS highAddress;","")
    s=section(s,"            if (!m_bCapture && !g_DoNotCreateDataFiles)","            break;","")
    # Bound the mapped packet size and reject mapping failure.
    s=s.replace("    RequestedSize_ -= RequestedSize_ % (m_pWfExt->Format.nBlockAlign);",
                "    if (RequestedSize_ > 65536 || RequestedSize_ % 4) return STATUS_INVALID_PARAMETER;")
    anchor="    m_pDmaBuffer = (BYTE*)m_pPortStream->MapAllocatedPages(pBufferMdl, MmCached);"
    if s.count(anchor)!=2: raise ValueError("map anchors")
    s=s.replace(anchor,anchor+"""
    if(!m_pDmaBuffer) {
        m_pPortStream->FreePagesFromMdl(pBufferMdl);
        return STATUS_INSUFFICIENT_RESOURCES;
    }
    RtlZeroMemory(m_pDmaBuffer,RequestedSize_);""")
    s=one(s,"    switch (State_)\n","""    if(State_ != KSSTATE_RUN) {
        m_pMiniport->m_pAdapterCommon->GetOmsCable()->State(this,m_bCapture!=FALSE,false,false);
        if(m_KsState==KSSTATE_RUN && State_==KSSTATE_STOP && m_pNotificationTimer) {
            ExCancelTimer(m_pNotificationTimer,NULL);
            KeFlushQueuedDpcs();
        }
    }
    switch (State_)
""")
    s=one(s,"        case KSSTATE_RUN:\n","""        case KSSTATE_RUN:
            m_pMiniport->m_pAdapterCommon->GetOmsCable()->State(this,m_bCapture!=FALSE,true,m_omsProtected);
""")
    s=section(s,"        if (!g_DoNotCreateDataFiles)\n","    // Increment the DMA position","        ReadBytes(ByteDisplacement);\n    }\n\n")
    # Do not dereference absent buffers; bound long stalls and make elapsed bytes frame-aligned.
    pos=s.index("VOID CMiniportWaveRTStream::UpdatePosition")
    marker=s.index("    // Convert ticks to 100ns units.",pos)
    s=s[:marker]+"    if(!m_pDmaBuffer || !m_ulDmaBufferSize) return;\n"+s[marker:]
    # Avoid arithmetic overflow after a long scheduling stall.
    s=one(s,"    ULONG ByteDisplacement = ((m_ulDmaMovementRate * TimeElapsedInMS) + m_byteDisplacementCarryForward) / 1000 ;",
          "    if(TimeElapsedInMS>1000) TimeElapsedInMS=1000;\n    ULONG ByteDisplacement = ((m_ulDmaMovementRate * TimeElapsedInMS) + m_byteDisplacementCarryForward) / 1000 ;")
    # The upstream timer moves a multiple of 192 bytes per millisecond at this one format.
    content="""    m_pMiniport->m_pAdapterCommon->GetOmsCable()->Transfer(
        this,m_bCapture!=FALSE,m_pDmaBuffer,m_ulDmaBufferSize,m_ullLinearPosition,ByteDisplacement);"""
    s=body(s,"VOID CMiniportWaveRTStream::WriteBytes",content)
    s=body(s,"VOID CMiniportWaveRTStream::ReadBytes",content)
    # Fail closed on protected content. Reject forwarding protected audio; no rights bypass.
    s=body(s,"CMiniportWaveRTStream::SetContentId", """    PAGED_CODE();
    m_omsProtected = !drmRights || drmRights->CopyProtect || drmRights->DigitalOutputDisable;
    m_pMiniport->m_pAdapterCommon->GetOmsCable()->Protect(this,m_omsProtected);
    if(m_omsProtected) return STATUS_ACCESS_DENIED;
    m_ulContentId=contentId;
    NTSTATUS status=m_pMiniport->UpdateDrmRights();
    if(!NT_SUCCESS(status)) {
        m_omsProtected=true;
        m_pMiniport->m_pAdapterCommon->GetOmsCable()->Protect(this,true);
    }
    return status;""")
    write(root,p,s)
    p="Source/Filters/micarraywavtable.h";s=read(root,p)
    s=s.replace("MICARRAY_32_BITS_PER_SAMPLE_PCM","MICARRAY_16_BITS_PER_SAMPLE_PCM")
    s=one(s,"16_BITS_PER_SAMPLE_PCM         32      // 32 Bits","16_BITS_PER_SAMPLE_PCM         16      // 16 Bits")
    s=one(s,"                384000,\n                8,\n                32,","                192000,\n                4,\n                16,")
    s=one(s,"            32,\n            KSAUDIO_SPEAKER_STEREO","            16,\n            KSAUDIO_SPEAKER_STEREO")
    s=s.replace("48 KHz 32-bit","48 KHz 16-bit")
    write(root,p,s)
    p="Source/Main/SimpleAudioSample.inx";s=read(root,p)
    s=s.replace("simpleaudiosample.sys","omsaudio.sys").replace("SimpleAudioSample.cat","OmsAudio.cat")
    s=s.replace("ROOT\\SimpleAudioSample","ROOT\\OMSVirtualAudio").replace("AddService=SimpleAudioSample,","AddService=OmsAudio,").replace("KmdfService = SimpleAudioSample,","KmdfService = OmsAudio,")
    s=s.replace("TODO-Set-Provider","Microphone Studio Ultimate").replace("TODO-Set-Manufacturer","Microphone Studio Ultimate").replace("TODO-Set-Copyright","OMS contributors; upstream Microsoft sample")
    s=s.replace("Virtual Audio Device (WDM) - Simple Audio Sample Driver","Microphone Studio Virtual Audio Driver")
    s=s.replace("Virtual Audio Device (WDM) - Simple Audio Sample","Microphone Studio Virtual Audio")
    s=s.replace("Simple Audio Sample Wave Speaker","Microphone Studio Virtual Audio Input").replace("Simple Audio Sample Topology Speaker","Microphone Studio Virtual Audio Input")
    s=s.replace("Simple Audio Sample Wave Microphone Array - Front","Microphone Studio Virtual Mic").replace("Simple Audio Sample Topology Microphone Array - Front","Microphone Studio Virtual Mic")
    # No claim of DRM certification for the modified device.
    s=section(s,"[SignatureAttributes]","[Manufacturer]","")
    s=s.replace("02/22/2016, 1.0.0.1","12/21/2026, 2.1.0.0")
    write(root,p,s)
    p="Source/Main/Main.vcxproj";s=read(root,p)
    s=s.replace("<TargetName>SimpleAudioSample</TargetName>","<TargetName>OmsAudio</TargetName>")
    s=one(s,'    <ClCompile Include="minwavertstream.cpp" />','    <ClCompile Include="minwavertstream.cpp" />\n    <ClCompile Include="oms_pcm.cpp" />')
    write(root,p,s)
    p="Source/Main/SimpleAudioSample.rc";s=read(root,p)
    s=s.replace("Microsoft Virtual Simple Audio Sample Driver","Microphone Studio Virtual Audio Driver").replace("SimpleAudioSample.sys","OmsAudio.sys")
    write(root,p,s)
    # Keep upstream files unvendored; add only original OMS code.
    shutil.copyfile(HERE/"oms_cable.hpp",root/"Source/Inc/oms_cable.hpp")
    pcm=HERE.parent/"driver-core/pcm"
    shutil.copyfile(pcm/"oms_pcm.h",root/"Source/Inc/oms_pcm.h")
    write(root,"Source/Main/oms_pcm.cpp","#define OMS_WDK 1\n"+read(pcm,"oms_pcm.c"))

if __name__=="__main__":
    parser=argparse.ArgumentParser()
    parser.add_argument("sample",type=Path)
    args=parser.parse_args()
    transform(args.sample)
    print("WaveRT source integration prepared; no installation or signing performed.")
