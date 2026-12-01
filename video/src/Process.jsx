import React from 'react';
import {AbsoluteFill, Html5Audio, Img, interpolate, Sequence, staticFile, useCurrentFrame} from 'remotion';
import classBefore from '../../screenshots/20261125-sheet-01/01-before.png';
import classAfter from '../../screenshots/20261125-sheet-01/02-after.png';
import exportBefore from '../../screenshots/20261126-class-xlsx-01/01-before.png';
import exportAfter from '../../screenshots/20261126-class-xlsx-01/02-after.png';
import alertBefore from '../../screenshots/20261127-sheet-design-01/01-before.png';
import alertAfter from '../../screenshots/20261127-sheet-design-01/02-after.png';
import scoreBefore from '../../screenshots/20261127-unconfirmed-01/01-before.png';
import scoreAfter from '../../screenshots/20261127-unconfirmed-01/02-after.png';
import editBefore from '../../screenshots/20261127-mark-edit-01/01-before.png';
import editAfter from '../../screenshots/20261127-mark-edit-01/02-after.png';
import detailBefore from '../../screenshots/20261129-detail-design-01/01-before.png';
import detailAfter from '../../screenshots/20261129-detail-design-01/02-after.png';

const cases = [
  {
    title:'학급 전체의 문장을 먼저 읽도록',
    quote:'첫 화면에 엑셀시트처럼 학생 이름, 총점, 평가결과, 평가 문장 만 나오도록 수정',
    reason:'한 명씩 열어야 문장을 읽을 수 있었어요. 학급 표에서 먼저 읽고, 확인할 학생만 선택하도록 바꿨어요.',
    before:[classBefore,'학생 목록과 한 학생의 상세 화면',0.28,0.55],
    after:[classAfter,'이름·총점·결과·문장이 한 줄에',0.48,0.47],
  },
  {
    title:'교사가 고친 문장을 한 파일로',
    quote:'전체 학생의 평가문장을 하나의 파일로',
    reason:'학생별로 문장을 옮겨 적는 일을 줄이려고 엑셀 다운로드를 넣었어요. 내려받은 27행을 화면과 대조했어요.',
    before:[exportBefore,'수정본은 검토용 JSON으로 저장',0.78,0.22],
    after:[exportAfter,'학급 전체를 한 시트로 내려받기',0.94,0.23],
  },
  {
    title:'먼저 확인할 학생이 눈에 띄도록',
    quote:'좋아 그렇게 바꿔줘 판정보류 와 같이 반드시 확인해야할 부분은 빨간색으로 표시되도록 해줘',
    reason:'낮은 수준을 받은 학생과 자료가 부족한 학생을 구분해야 했어요. 보류는 빨간색, ‘하’는 주황색으로 표시했어요.',
    before:[alertBefore,'보라색 판정보류',0.26,0.74],
    after:[alertAfter,'빨간 판정보류와 미확인 점수',0.28,0.68],
  },
  {
    title:'목록에는 확인 여부만 남기기',
    quote:'미확인만 남기고 정답 몇개인지는 안써도 될 것 같아 어차피 클릭하면 세부 내용 나오니까',
    reason:'학급 표에서는 총점을 확정했는지만 알면 돼요. 정답 수와 빠진 문항은 학생을 선택한 뒤 확인할 수 있어요.',
    before:[scoreBefore,'정답 3개 · 1개 미확인',0.20,0.68],
    after:[scoreAfter,'총점 칸에는 ‘미확인’만',0.20,0.68],
  },
  {
    title:'미기록 문항을 바로 정정하기',
    quote:'그냥 미기록은 정오답 표시할 수 있도록 수정할 수 있는 기능 둬도 될 거 같아',
    reason:'파일을 다시 올리지 않고 5번에 O를 입력하면 4/5점이 돼요. 원래 미기록과 교사의 정정값은 함께 저장돼요.',
    before:[editBefore,'5번 결과가 미기록',0.45,0.44],
    after:[editAfter,'같은 문항에 교사가 O 입력',0.45,0.44],
  },
  {
    title:'근거를 보면서 문장을 고치도록',
    quote:'세부 내용 나오는 화면 디자인도 수정하면 좋겠는데',
    reason:'근거를 읽고 아래로 내려가면 원래 문장을 놓치기 쉬웠어요. AI 초안과 교사 수정란을 좌우에 두어 함께 읽게 했어요.',
    before:[detailBefore,'근거 아래에 이어지는 수정란',0.45,0.61],
    after:[detailAfter,'왼쪽은 AI 근거, 오른쪽은 교사 수정',0.53,0.55],
  },
];

const fps=24, intro=8, perCase=21, outro=8;
export const processDuration=(intro+cases.length*perCase+outro)*fps;
const dark='#103f35', light='#f5f4eb', ink='#152e26', mint='#d9f49e';
const clamp={extrapolateLeft:'clamp',extrapolateRight:'clamp'};

function Screen({entry,after,zoom}){
  const [src,caption,x,y]=entry;
  // Start with the complete 1280 × 960 capture, then enlarge the point being discussed.
  return <div style={{width:800}}>
    <div style={{display:'flex',alignItems:'center',gap:18,marginBottom:10}}>
      <b style={{fontSize:25,background:after?dark:'#dfe3d9',color:after?'white':ink,padding:'4px 14px',borderRadius:5}}>{after?'수정 후':'수정 전'}</b>
      <span style={{fontSize:27,fontWeight:600}}>{caption}</span>
    </div>
    <div style={{width:800,height:600,overflow:'hidden',outline:'2px solid #b8c8bb',borderRadius:8,background:'white'}}>
      <Img src={src} style={{display:'block',width:800,height:600,transformOrigin:`${x*100}% ${y*100}%`,transform:`scale(${zoom})`}}/>
    </div>
  </div>;
}

function Comparison({item,index}){
  const t=useCurrentFrame()/fps;
  const zoom=interpolate(t,[0,7,10,19,21],[1,1,1.65,1.65,1],clamp);
  const reason=t>=9;
  return <AbsoluteFill style={{padding:'40px 90px',background:light,color:ink}}>
    <div style={{display:'flex',alignItems:'baseline',justifyContent:'space-between',borderBottom:'2px solid #c6d2c7',paddingBottom:14}}>
      <span style={{fontSize:28,fontWeight:700}}>EduAssess AI　/　만든 과정</span>
      <span style={{fontSize:26,color:'#4a6457'}}>화면 개선　{String(index+1).padStart(2,'0')} / 06</span>
    </div>
    <h1 style={{fontSize:57,letterSpacing:-3,margin:'18px 0 17px'}}>{item.title}</h1>
    <div style={{display:'flex',justifyContent:'space-between',padding:'0 28px'}}>
      <Screen entry={item.before} zoom={zoom}/><Screen entry={item.after} after zoom={zoom}/>
    </div>
    <div style={{marginTop:25,background:dark,color:'white',borderRadius:10,padding:'18px 30px',display:'flex',gap:28,alignItems:'center',minHeight:117}}>
      <b style={{fontSize:25,whiteSpace:'nowrap',color:mint}}>{reason?'바꾼 이유':'내가 AI에게 한 요청'}</b>
      <div style={{fontSize:34,lineHeight:1.42,wordBreak:'keep-all',letterSpacing:-.8}}>{reason?item.reason:'“'+item.quote+'”'}</div>
    </div>
  </AbsoluteFill>;
}

function Bookend({closing=false}){
  const t=useCurrentFrame();
  return <AbsoluteFill style={{background:dark,color:'white',padding:'90px 120px',justifyContent:'center'}}>
    <div style={{color:mint,fontSize:34,fontWeight:700}}>EduAssess AI　/　만든 과정</div>
    <h1 style={{fontSize:91,lineHeight:1.3,letterSpacing:-5,margin:'38px 0',transform:`translateY(${interpolate(t,[0,18],[14,0],clamp)}px)`}}>
      {closing?'초안은 AI가 제안하고,':'27명의 평가 문장을'}<br/>{closing?'최종 기록은 교사가 확정합니다.':'교사는 어떻게 검토할까요?'}</h1>
    <div style={{borderTop:'2px solid #638273',paddingTop:26,fontSize:35,lineHeight:1.55}}>
      {closing?'학급 표에서 살펴보고, 근거를 확인해 고친 뒤, 엑셀 한 파일로 저장합니다.':'실제 개발 요청과 전후 화면으로 돌아본 여섯 번의 개선'}<br/>
      <span style={{fontSize:27,color:'#c4d9c9'}}>{closing?'rldusovuun.github.io/eduassess-ai-final/review-app/':'4학년 수학 · 삼각형 공개 가상 학급'}</span>
    </div>
  </AbsoluteFill>;
}

export function Process(){
  return <AbsoluteFill style={{fontFamily:'"Malgun Gothic", sans-serif'}}>
    <Html5Audio src={staticFile('trailer-music.wav')} loop volume={frame=>0.32*interpolate(frame,[processDuration-65,processDuration-1],[1,0],clamp)}/>
    <Sequence durationInFrames={intro*fps}><Bookend/></Sequence>
    {cases.map((item,i)=><Sequence key={item.title} from={(intro+i*perCase)*fps} durationInFrames={perCase*fps}><Comparison item={item} index={i}/></Sequence>)}
    <Sequence from={(intro+cases.length*perCase)*fps} durationInFrames={outro*fps}><Bookend closing/></Sequence>
  </AbsoluteFill>;
}
