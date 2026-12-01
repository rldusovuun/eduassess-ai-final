// Original instrumental cue. Generate locally from notes; no external audio assets.
const fs = require('node:fs');
const path = require('node:path');
const sampleRate = 24000;
const duration = 60;
const samples = new Float32Array(sampleRate * duration);
const beat = 0.625;
const chords = [[50,57,62,66,69],[47,54,59,62,66],[43,50,55,59,62],[45,52,57,61,64]];
function tone(time, midi, length, gain) {
  const hz = 440 * 2 ** ((midi - 69) / 12);
  const start = Math.round(time * sampleRate);
  const count = Math.min(Math.ceil(length * sampleRate), samples.length-start);
  for(let i=0;i<count;i++) {
    const t=i/sampleRate, phase=2*Math.PI*hz*t;
    const envelope=(1-Math.exp(-t*55))*Math.exp(-t*3/length)*Math.min(1,(length-t)*9);
    samples[start+i]+=gain*envelope*(Math.sin(phase)+0.20*Math.sin(phase*2)+0.08*Math.sin(phase*3));
  }
}
for(let bar=0;bar<24;bar++) {
  const chord=chords[(bar===23?0:bar)%4], start=bar*beat*4;
  tone(start,chord[0],2.1,0.23);
  const pattern=bar%2 ? [1,3,2,4] : [2,1,3,2];
  pattern.forEach((voice,i)=>tone(start+i*beat,chord[voice]+12,1.1,0.16));
  if(bar>2 && bar<22)tone(start+2.5*beat,chord[4]+12,0.95,0.09);
}
const pcm=Buffer.alloc(44+samples.length*2);
pcm.write('RIFF');pcm.writeUInt32LE(pcm.length-8,4);pcm.write('WAVEfmt ',8);
pcm.writeUInt32LE(16,16);pcm.writeUInt16LE(1,20);pcm.writeUInt16LE(1,22);
pcm.writeUInt32LE(sampleRate,24);pcm.writeUInt32LE(sampleRate*2,28);pcm.writeUInt16LE(2,32);
pcm.writeUInt16LE(16,34);pcm.write('data',36);pcm.writeUInt32LE(samples.length*2,40);
for(let i=0;i<samples.length;i++) {
  const fade=Math.min(1,i/(sampleRate*.4),(samples.length-i)/(sampleRate*1.5));
  pcm.writeInt16LE(Math.round(Math.tanh(samples[i])*fade*32767),44+i*2);
}
const dir=path.join(__dirname,'public');
fs.mkdirSync(dir,{recursive:true});
fs.writeFileSync(path.join(dir,'trailer-music.wav'),pcm);
