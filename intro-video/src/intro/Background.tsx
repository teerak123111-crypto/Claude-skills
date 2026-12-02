import {AbsoluteFill, Easing, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

// Decorative backdrop: dark gradient, a faint grid and two drifting glows.
export const Background = () => {
  const frame = useCurrentFrame();
  const {durationInFrames} = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background: 'radial-gradient(circle at 50% 40%, #1b1f4a 0%, #0a0b1e 70%)',
        overflow: 'hidden',
      }}
    >
      <AbsoluteFill
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,0.05) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.05) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
          opacity: interpolate(frame, [0, 30], [0, 1], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
          }),
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 900,
          height: 900,
          borderRadius: '50%',
          left: -200,
          top: -250,
          background: 'radial-gradient(circle, rgba(124,58,237,0.55) 0%, transparent 65%)',
          translate: interpolate(frame, [0, durationInFrames], ['0px 0px', '260px 140px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.45, 0, 0.55, 1),
          }),
        }}
      />
      <div
        style={{
          position: 'absolute',
          width: 1000,
          height: 1000,
          borderRadius: '50%',
          right: -300,
          bottom: -400,
          background: 'radial-gradient(circle, rgba(6,182,212,0.45) 0%, transparent 65%)',
          translate: interpolate(frame, [0, durationInFrames], ['0px 0px', '-240px -120px'], {
            extrapolateLeft: 'clamp',
            extrapolateRight: 'clamp',
            easing: Easing.bezier(0.45, 0, 0.55, 1),
          }),
        }}
      />
    </AbsoluteFill>
  );
};
