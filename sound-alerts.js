/* Original synthesized sound effects. No external audio or copyrighted samples.
 * WAV generation is deterministic, local, and only runs on first playback. */
(function(root){
  'use strict';
  const RATE=22050;
  const presets=[
    ['fart-short','Prout express','Humour',.52],['fart-long','Prout interminable','Humour',1.45],
    ['fart-double','Double prout','Humour',1.1],['squeak','Couic','Humour',.42],
    ['boing','Boing cartoon','Humour',.8],['slide','Glissade ridicule','Humour',.9],
    ['rimshot','Ba-dum-tss','Réactions',.9],['fail','Échec cuivré','Réactions',1.15],
    ['crickets','Criquets gênés','Réactions',1.65],['scratch','Scratch surprise','Réactions',.65],
    ['laugh','Rire extraterrestre','Réactions',1.3],['gasp','Surprise cartoon','Réactions',.7],
    ['ding','Ding notification','Stream',.65],['bell','Cloche de bienvenue','Stream',1.2],
    ['applause','Applaudissements','Stream',1.7],['countdown','Compte à rebours','Stream',1.8],
    ['censor','Bip de censure','Stream',.8],['transition','Transition swoosh','Stream',.85],
    ['victory','Victoire arcade','Jeux',1.45],['levelup','Niveau supérieur','Jeux',.9],
    ['coin','Pièce arcade','Jeux',.48],['error','Erreur / buzzer','Jeux',.58],
    ['laser','Laser rétro','Jeux',.55],['gameover','Fin de partie','Jeux',1.35],
    ['pop','Pop bulle','Effets',.3],['punch','Impact cartoon','Effets',.42],
    ['blast','Explosion cartoon','Effets',.95],['gong','Gong dramatique','Effets',1.8],
    ['mystery','Suspense mystérieux','Effets',1.45],['horn','Klaxon festif','Effets',.95]
  ].map(([id,name,category,duration])=>Object.freeze({id:'preset-'+id,name,category,duration,preset:true}));
  const byId=new Map(presets.map(s=>[s.id,s]));
  function wave(id){
    const p=byId.get(id);
    if(!p)throw new Error('Son inconnu');
    const data=new Float32Array(Math.ceil(p.duration*RATE));
    let seed=123456789;
    for(const c of id)seed=Math.imul(seed^c.charCodeAt(0),16777619)>>>0;
    function noise(){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/2147483648-1;}
    function env(t,d,a=.009,r=.04){return Math.max(0,Math.min(1,t/a,(d-t)/r));}
    function tone(at,d,from,to,amp=.5,kind='sine',vib=0){
      let phase=0;
      const n=Math.floor(d*RATE),start=Math.round(at*RATE);
      for(let i=0;i<n&&start+i<data.length;i++){
        const t=i/RATE,f=(from+(to-from)*t/d)*(1+vib*Math.sin(2*Math.PI*10*t));
        phase+=2*Math.PI*f/RATE;
        const s=Math.sin(phase);
        const x=kind==='buzz'?(.7*s+.21*Math.sin(2*phase)+.09*Math.sin(3*phase)):kind==='square'?(.76*s+.24*Math.sin(3*phase)):s;
        data[start+i]+=amp*env(t,d)*x;
      }
    }
    function hiss(at,d,amp=.4,smooth=.3,decay=0){
      let lp=0;const start=Math.round(at*RATE);
      for(let i=0;i<Math.floor(d*RATE)&&start+i<data.length;i++){
        const t=i/RATE;lp+=smooth*(noise()-lp);
        data[start+i]+=amp*env(t,d,.006,.04)*Math.exp(-decay*t)*lp;
      }
    }
    function notes(values,step=.16,amp=.4){values.forEach((f,i)=>tone(i*step,step*.95,f,f,amp,'buzz'));}
    function fart(at,d,f){tone(at,d,f,f*.65,.64,'buzz',.22);hiss(at,d,.48,.12,1.3);tone(at,d,f*1.6,f*.9,.12,'square',.18);}
    switch(id.slice(7)){
      case 'fart-short':fart(0,.5,100);break;
      case 'fart-long':fart(0,1.4,78);break;
      case 'fart-double':fart(0,.35,125);fart(.44,.62,86);break;
      case 'squeak':tone(0,.4,1400,600,.6,'buzz',.08);break;
      case 'boing':tone(0,.76,560,125,.65,'buzz',.13);break;
      case 'slide':tone(0,.86,1400,120,.5,'sine',.04);break;
      case 'rimshot':tone(0,.12,180,80,.65);hiss(.13,.14,.8,.5,7);hiss(.31,.53,.8,.95,6);break;
      case 'fail':notes([392,349,311,185],.27,.55);break;
      case 'crickets':for(let i=0;i<5;i++){tone(i*.31,.11,3700,3200,.34,'buzz',.06);tone(i*.31+.13,.09,3100,3600,.22,'buzz');}break;
      case 'scratch':hiss(0,.61,.8,.85);tone(0,.3,1300,160,.45,'buzz',.08);tone(.31,.3,280,980,.42,'buzz');break;
      case 'laugh':for(let i=0;i<6;i++)tone(i*.2,.17,700-i*47,390-i*21,.5,'buzz',.11);break;
      case 'gasp':hiss(0,.6,.7,.5,1.5);tone(.03,.6,250,850,.55,'sine');break;
      case 'ding':tone(0,.62,1030,1030,.47);tone(0,.45,1545,1545,.23);break;
      case 'bell':tone(0,1.16,650,650,.48);tone(0,.75,1315,1315,.25);tone(0,.45,1920,1920,.14);break;
      case 'applause':for(let i=0;i<23;i++)hiss(i*.071,.1,.76,.95,29);break;
      case 'countdown':[0,.43,.86,1.29].forEach((a,i)=>tone(a,i===3?.42:.23,i===3?1100:600,i===3?1100:600,.52));break;
      case 'censor':tone(0,.78,1000,1000,.56);break;
      case 'transition':hiss(0,.81,.95,.6,1.2);tone(0,.78,160,1200,.22,'sine');break;
      case 'victory':notes([330,494,587,740,660,880],.22,.55);break;
      case 'levelup':notes([330,440,554,660,880],.17,.54);break;
      case 'coin':tone(0,.14,980,1100,.5,'square');tone(.14,.31,1560,1560,.48);break;
      case 'error':tone(0,.55,145,145,.65,'buzz');tone(0,.55,159,159,.22,'buzz');break;
      case 'laser':tone(0,.52,1950,90,.64,'square',.03);break;
      case 'gameover':notes([659,523,392,330,196],.25,.5);break;
      case 'pop':tone(0,.27,580,80,.64);hiss(0,.07,.45,.6,12);break;
      case 'punch':tone(0,.38,145,40,.75);hiss(0,.19,.72,.48,18);break;
      case 'blast':hiss(0,.92,1.2,.12,3);tone(0,.65,95,28,.62,'buzz');break;
      case 'gong':tone(0,1.75,170,170,.56);tone(0,1.25,283,283,.28);tone(0,.7,670,670,.13);break;
      case 'mystery':tone(0,1.4,160,166,.38);tone(.2,1.2,226,223,.36);tone(.5,.8,319,316,.27);break;
      case 'horn':tone(0,.9,370,370,.55,'buzz',.012);tone(0,.9,465,465,.34,'buzz');break;
    }
    // Normalize peaks and apply a short edge fade to avoid clicks.
    let peak=0;for(const x of data)peak=Math.max(peak,Math.abs(x));
    const scale=peak>.85?.85/peak:1;
    const buffer=new ArrayBuffer(44+data.length*2),v=new DataView(buffer);
    const word=(offset,s)=>{for(let i=0;i<s.length;i++)v.setUint8(offset+i,s.charCodeAt(i));};
    word(0,'RIFF');v.setUint32(4,buffer.byteLength-8,true);word(8,'WAVE');word(12,'fmt ');
    v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,RATE,true);
    v.setUint32(28,RATE*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);word(36,'data');v.setUint32(40,data.length*2,true);
    for(let i=0;i<data.length;i++)v.setInt16(44+2*i,Math.round(32767*data[i]*scale*Math.max(0,Math.min(1,i/100,(data.length-1-i)/100))),true);
    return buffer;
  }
  const api=Object.freeze({presets:Object.freeze(presets),wave});
  if(typeof module!=='undefined'&&module.exports)module.exports=api;
  else root.SoundAlerts=api;
})(typeof globalThis!=='undefined'?globalThis:this);
