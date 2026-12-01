import React from 'react';
import {AbsoluteFill, Html5Audio, Img, Sequence, interpolate, staticFile, useCurrentFrame} from 'remotion';
import sheet from '../../screenshots/20261127-sheet-design-01/02-after.png';
import detail from '../../screenshots/20261129-detail-design-01/02-after.png';

const green = '#0b4638';
const ink = '#142f29';
const paper = '#f5f5eb';
const lime = '#d7f296';
const font = '"Malgun Gothic", sans-serif';
const clamp = {extrapolateLeft:'clamp', extrapolateRight:'clamp'};
const scenes = [
  {seconds:8, label:'학급 평가', title:['초등교사를 위한','학급 평가 검토실'], body:'학생별 평가 문장과 그 근거를 한눈에 살펴보세요.'},
  {seconds:10, label:'학급 평가표', title:['27명의 평가 문장,','한 표에서'], body:'이름, 총점, 수준을 따라 읽다가 궁금한 학생을 선택하세요.'},
  {seconds:12, label:'학생별 근거', title:['이 문장은 어디서','나왔을까요?'], body:'AI가 제안한 문장 아래에서 근거 문항과 O/X를 대조할 수 있습니다.'},
  {seconds:11, label:'미기록 확인', title:['빠진 한 문항도','놓치지 않도록'], body:'빨간 미확인 표시를 따라가서 교사가 확인한 정오를 입력하세요.'},
  {seconds:11, label:'교사 최종 검토', title:['선생님의 말로','마무리하세요'], body:'수준·사유·문장을 고치고 수정본을 저장하세요. 전체 학급은 엑셀 한 파일로 받습니다.'},
  {seconds:8, label:'공개 데모', title:['우리 반 평가,','근거와 함께.'], body:'4학년 수학 삼각형 가상 학급으로 직접 살펴보세요.'},
];

function Crop({src, x, y, width, scale, height}) {
  return <div style={{position:'relative',width,height,overflow:'hidden',background:'white',borderRadius:12}}>
    <Img src={src} style={{position:'absolute',width:1280*scale,maxWidth:'none',left:-x*scale,top:-y*scale}}/>
  </div>;
}

function Visual({index,frame}) {
  const advance=interpolate(frame,[90,112],[0,1],clamp);
  if(index===0 || index===5) return <div style={{height:595,borderRadius:24,background:'#155848',display:'grid',placeContent:'center',textAlign:'center',position:'relative',overflow:'hidden'}}>
    {[0,1,2].map(i=><div key={i} style={{position:'absolute',width:380+i*145,height:380+i*145,left:260-i*72,top:95-i*72,border:'2px solid #417263',borderRadius:'50%',transform:'scale('+interpolate(frame,[0,210],[.92,1.09],clamp)+')'}}/>)}
    <div style={{position:'relative',background:green,padding:'34px 58px',borderRadius:18,color:lime,fontWeight:700,fontSize:index===0?100:82}}>{index===0?'EduAssess AI':'공개 데모'}</div>
    <div style={{position:'relative',marginTop:18,color:'white',fontSize:32}}>교사 평가 검토실</div>
  </div>;
  if(index===1) return <div style={{background:'white',borderRadius:18,padding:20}}>
    <Crop src={sheet} x={36} y={78} width={858} height={100} scale={1}/>
    <Crop src={sheet} x={37} y={164+interpolate(frame,[65,218],[0,250],clamp)} width={858} height={420} scale={1}/>
  </div>;
  if(index===2) return <div style={{background:'white',padding:18,borderRadius:18}}>
    <Crop src={detail} x={43} y={320+interpolate(frame,[115,235],[0,204],clamp)} width={858} height={555} scale={1.40}/>
  </div>;
  if(index===3) return <div style={{background:'white',padding:40,borderRadius:18}}>
    <div style={{fontSize:31,color:'#516b60'}}>새봄 · 5번 문항</div>
    <h3 style={{fontSize:44,lineHeight:1.5,margin:'25px 0'}}>한 각이 둔각인 삼각형을<br/>하나 그리세요.</h3>
    <div style={{display:'flex',gap:20,alignItems:'center',fontSize:38}}>
      <span style={{background:'#fce6e2',color:'#a32d30',padding:'8px 20px',borderRadius:10}}>미기록</span>
      <span style={{opacity:advance}}>→　O · 정답</span>
    </div>
    <div style={{marginTop:42,borderTop:'2px solid #d5e2d7',paddingTop:22,fontSize:34,color:green}}>총점　<b>{advance===1?'4 / 5점':'미확인'}</b></div>
  </div>;
  return <div style={{background:'white',padding:18,borderRadius:18}}>
    <Crop src={detail} x={681} y={320+interpolate(frame,[110,230],[0,70],clamp)} width={858} height={540} scale={1.54}/>
  </div>;
}

function Scene({index}) {
  const frame=useCurrentFrame();
  const scene=scenes[index];
  const dark=index===0||index===5;
  const rise=interpolate(frame,[0,15],[20,0],clamp);
  return <AbsoluteFill style={{fontFamily:font,background:dark?green:paper,color:dark?'#fff':ink,padding:'65px 92px'}}>
    <div style={{display:'flex',alignItems:'baseline',justifyContent:'space-between',borderBottom:'2px solid '+(dark?'#518074':'#bdcdc1'),paddingBottom:22}}>
      <b style={{fontSize:33,letterSpacing:-1}}>EduAssess AI</b><span style={{fontSize:24}}>{scene.label}</span>
    </div>
    <div style={{display:'grid',gridTemplateColumns:'1fr 900px',alignItems:'center',gap:45,flex:1,transform:'translateY('+rise+'px)'}}>
      <div>
        <div style={{height:6,width:68,background:dark?lime:'#467c51',marginBottom:35}}/>
        <h1 style={{fontSize:79,letterSpacing:-5,lineHeight:1.28,margin:0}}>{scene.title.map(line=><React.Fragment key={line}>{line}<br/></React.Fragment>)}</h1>
        <p style={{fontSize:36,lineHeight:1.55,wordBreak:'keep-all',maxWidth:690,marginTop:32}}>{scene.body}</p>
      </div>
      <Visual index={index} frame={frame}/>
    </div>
    <div style={{display:'flex',justifyContent:'space-between',alignItems:'center',gap:30,borderTop:'2px solid '+(dark?'#518074':'#bdcdc1'),paddingTop:20,fontSize:25,color:dark?'#d6e8dc':'#435f50'}}>
      <span>{index===5?'rldusovuun.github.io/eduassess-ai-final/review-app/':'4학년 수학 · 삼각형　/　공개 가상 학급'}</span>
      <div style={{display:'flex',gap:9}}>{scenes.map((_,i)=><span key={i} style={{width:i===index?58:20,height:7,background:i===index?(dark?lime:green):(dark?'#507669':'#c7d3c7')}}/>)}</div>
    </div>
  </AbsoluteFill>;
}

export function Trailer(){
  let start=0;
  return <AbsoluteFill><Html5Audio src={staticFile('trailer-music.wav')} volume={0.55}/>
    {scenes.map((scene,index)=>{
      const from=start;
      start+=scene.seconds*30;
      return <Sequence key={scene.label} from={from} durationInFrames={scene.seconds*30}><Scene index={index}/></Sequence>;
    })}
  </AbsoluteFill>;
}
