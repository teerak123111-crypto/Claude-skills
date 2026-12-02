import {AbsoluteFill, Easing, interpolate, Sequence, useCurrentFrame, useVideoConfig} from 'remotion';
import {Background} from './Background';
import {Logo} from './Logo';
import {AccentLine, Subtitle, Title} from './Texts';

// Shifts the logo up once the text arrives, and fades everything out at the end.
const Stage = ({children}: {readonly children: React.ReactNode}) => {
  const frame = useCurrentFrame();
  const {fps, durationInFrames} = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        justifyContent: 'center',
        alignItems: 'center',
        opacity: interpolate(frame, [durationInFrames - 1.2 * fps, durationInFrames], [1, 0], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }),
        scale: interpolate(frame, [durationInFrames - 1.2 * fps, durationInFrames], [1, 1.08], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.55, 0, 1, 0.45),
          output: 'perceptual-scale',
        }),
      }}
    >
      {children}
    </AbsoluteFill>
  );
};

export const Intro = () => {
  const {fps} = useVideoConfig();

  return (
    <AbsoluteFill>
      <Background />
      <Stage>
        <div
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            gap: 36,
            textAlign: 'center',
          }}
        >
          <Sequence name="Logo" layout="none">
            <Logo />
          </Sequence>
          <div style={{height: 210, display: 'flex', alignItems: 'flex-end'}}>
            <Sequence name="Title" from={1.4 * fps} layout="none">
              <Title />
            </Sequence>
          </div>
          <div style={{height: 8}}>
            <Sequence name="Accent line" from={2.4 * fps} layout="none">
              <AccentLine />
            </Sequence>
          </div>
          <div style={{height: 100}}>
            <Sequence name="Subtitle" from={3 * fps} layout="none">
              <Subtitle />
            </Sequence>
          </div>
        </div>
      </Stage>
    </AbsoluteFill>
  );
};
