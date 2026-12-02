import {Composition} from 'remotion';
import './fonts';
import {Intro} from './intro/Intro';

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="Intro"
      component={Intro}
      durationInFrames={300}
      fps={30}
      width={1920}
      height={1080}
    />
  );
};
