using NAudio.CoreAudioApi;
using NAudio.Wave;
using NAudio.Wave.SampleProviders;

// Maintainer-only probe. No installation, no system settings changes.
// Explicit opt-in; never falls back to default input or output.
if (args.Length != 1 || args[0] != "--probe") {
    Console.WriteLine("OMS probe: pass --probe in a controlled Windows audio lab with the signed OMS endpoints installed.");
    return 2;
}
try {
    using var enumerator = new MMDeviceEnumerator();
    var renders = enumerator.EnumerateAudioEndPoints(DataFlow.Render, DeviceState.Active)
        .Where(d => Matches(d.FriendlyName,"Microphone Studio Virtual Audio Input")).ToArray();
    var captures = enumerator.EnumerateAudioEndPoints(DataFlow.Capture, DeviceState.Active)
        .Where(d => Matches(d.FriendlyName,"Microphone Studio Virtual Mic")).ToArray();
    if (renders.Length != 1 || captures.Length != 1)
        throw new InvalidOperationException("Expected exactly one OMS render/capture endpoint. No audio sent.");
    using var render = renders[0];
    using var capture = captures[0];
    if (render.ID == capture.ID) throw new InvalidOperationException("Invalid endpoint identity.");
    Console.WriteLine($"Render: {render.FriendlyName}; capture: {capture.FriendlyName}");
    using var rec = new WasapiCapture(capture);
    rec.WaveFormat = new WaveFormat(48000, 16, 2);
    using var play = new WasapiOut(render, AudioClientShareMode.Shared, true, 30);
    var signal = new SignalGenerator(48000, 2) {
        Type = SignalGeneratorType.Sin, Frequency = 997, Gain = 0.02
    };
    play.Init(new SampleToWaveProvider16(signal));
    // Keep only statistical measurements; do not record, save or transmit sound.
    var lockObj = new object();
    double sin=0, cos=0, energy=0;
    long samples=0;
    bool collect=false;
    Exception? fault=null;
    rec.DataAvailable += (_, e) => {
        lock(lockObj) {
            if (!collect) return;
            for (int i=0; i+3<e.BytesRecorded; i+=4) {
                double x=BitConverter.ToInt16(e.Buffer,i)/32768.0;
                double phase=2*Math.PI*997*samples/48000;
                sin+=x*Math.Sin(phase); cos+=x*Math.Cos(phase); energy+=x*x;
                samples++;
            }
        }
    };
    rec.RecordingStopped += (_,e) => {lock(lockObj) {if(e.Exception!=null)fault=e.Exception;}};
    play.PlaybackStopped += (_,e) => {lock(lockObj) {if(e.Exception!=null)fault=e.Exception;}};
    rec.StartRecording();
    try {
        play.Play();
        Thread.Sleep(500);
        lock(lockObj) collect=true;
        Thread.Sleep(2500);
        lock(lockObj) collect=false;
    } finally {play.Stop(); rec.StopRecording();}
    lock(lockObj) {
        if(fault!=null) throw new InvalidOperationException("Audio device failure.",fault);
        double rms=samples>0?Math.Sqrt(energy/samples):0;
        double tone=samples>0&&energy>0?2*(sin*sin+cos*cos)/(samples*energy):0;
        Console.WriteLine($"Frames={samples}; RMS={rms:F5}; tone fraction={tone:F3}");
        if(samples<48000 || rms<0.003 || rms>0.1 || tone<0.5)
            throw new InvalidOperationException("No convincing test signal on virtual microphone.");
    }
    Console.WriteLine("PASS: generated tone reached OMS capture endpoint. Latency and certification not established.");
    return 0;
} catch(Exception e) {
    Console.Error.WriteLine(e.Message);
    return 1;
}

static bool Matches(string label,string name) => label.Equals(name,StringComparison.OrdinalIgnoreCase) || label.EndsWith("("+name+")",StringComparison.OrdinalIgnoreCase) || label.StartsWith(name+" (",StringComparison.OrdinalIgnoreCase);
