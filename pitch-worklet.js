// Two overlapping delay taps, continuously swept for approximate pitch shifting.
class PitchFX extends AudioWorkletProcessor {
 static get parameterDescriptors(){return [{name:'pitch',defaultValue:0,minValue:-12,maxValue:12}];}
 constructor(){super();this.buf=new Float32Array(16384);this.pos=0;this.phase=0;}
 process(inputs,outputs,params){const input=inputs[0]?.[0],out=outputs[0]?.[0];if(!out)return true;const span=Math.round(sampleRate*.045);const p=params.pitch[0];const ratio=2**(p/12);for(let i=0;i<out.length;i++){const x=input?.[i]||0;this.buf[this.pos]=x;this.phase=(this.phase+(1-ratio)/span+1)%1;let y=0;for(let j=0;j<2;j++){const phase=(this.phase+j*.5)%1;const delay=64+phase*span;const index=(this.pos-delay+this.buf.length)%this.buf.length;const k=Math.floor(index);const v=this.buf[k]*(1-(index-k))+this.buf[(k+1)%this.buf.length]*(index-k);y+=v*(.5-.5*Math.cos(2*Math.PI*phase));}out[i]=Math.abs(p)<.01?x:y;this.pos=(this.pos+1)%this.buf.length;}return true;}
}
registerProcessor('pitch-fx',PitchFX);
