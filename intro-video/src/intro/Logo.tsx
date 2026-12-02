import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

// Placeholder logo: gradient rounded square with a play symbol.
// Swap the <svg> for <Img src={staticFile('logo.png')} /> to use a real logo.
export const Logo = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <Interactive.Div
      name="Logo"
      style={{
        width: 260,
        height: 260,
        scale: interpolate(frame, [0, 1.2 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.spring({damping: 12}),
          output: 'perceptual-scale',
        }),
        rotate: interpolate(frame, [0, 1.2 * fps], ['-90deg', '0deg'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.spring({damping: 14}),
        }),
        translate: interpolate(frame, [1 * fps, 1.6 * fps], ['0px 213px', '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.65, 0, 0.35, 1),
        }),
        filter:'drop-shadow(0 0 40px rgba(139,92,246,0.7))',
      }}
    >
      <svg viewBox="0 0 200 200" width="100%" height="100%">
        <defs>
          <linearGradient id="logoGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#8b5cf6" />
            <stop offset="100%" stopColor="#06b6d4" />
          </linearGradient>
        </defs>
        <rect x="10" y="10" width="180" height="180" rx="48" fill="url(#logoGrad)" />
        <rect x="26" y="26" width="148" height="148" rx="36" fill="none" stroke="rgba(255,255,255,0.35)" strokeWidth="3" />
        <path d="M82 62 L142 100 L82 138 Z" fill="white" strokeLinejoin="round" stroke="white" strokeWidth="10" />
      </svg>
    </Interactive.Div>
  );
};
