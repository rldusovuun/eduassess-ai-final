import React from 'react';
import {AbsoluteFill, Composition, registerRoot} from 'remotion';
import {Trailer} from './Trailer';
import {Process, processDuration} from './Process';

function Title() {
  return (
    <AbsoluteFill style={{backgroundColor: '#094434', color: 'white',
      alignItems: 'center', justifyContent: 'center', fontFamily: 'Malgun Gothic, sans-serif', fontSize: 72}}>
      EduAssess AI · 교사 평가 검토실
    </AbsoluteFill>
  );
}

function Root() {
  return <>
    <Composition id="Title" component={Title} width={1920} height={1080} fps={30} durationInFrames={30} />
    <Composition id="Trailer" component={Trailer} width={1920} height={1080} fps={30} durationInFrames={1800} />
    <Composition id="Process" component={Process} width={1920} height={1080} fps={24} durationInFrames={processDuration} />
  </>;
}

registerRoot(Root);
