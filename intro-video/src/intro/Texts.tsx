import {Easing, Interactive, interpolate, useCurrentFrame, useVideoConfig} from 'remotion';

export const Title = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <Interactive.Div
      name="Title"
      style={{
        fontFamily: 'Kanit',
        fontWeight: 700,
        fontSize: 140,
        lineHeight: 1.25,
        color: 'white',
        letterSpacing: 2,
        opacity: interpolate(frame, [0, 0.8 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }),
        translate: interpolate(frame, [0, 1 * fps], ['0px 80px', '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      โชริน สตูดิโอ
    </Interactive.Div>
  );
};

export const AccentLine = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <Interactive.Div
      name="Accent line"
      style={{
        height: 8,
        borderRadius: 4,
        background: 'linear-gradient(90deg, #8b5cf6, #06b6d4)',
        width: interpolate(frame, [0, 0.9 * fps], [0, 520], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.65, 0, 0.35, 1),
        }),
      }}
    />
  );
};

export const Subtitle = () => {
  const frame = useCurrentFrame();
  const {fps} = useVideoConfig();

  return (
    <Interactive.Div
      name="Subtitle"
      style={{
        fontFamily: 'Kanit',
        fontWeight: 300,
        fontSize: 64,
        lineHeight: 1.4,
        color: '#c7d2fe',
        opacity: interpolate(frame, [0, 0.8 * fps], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        }),
        translate: interpolate(frame, [0, 1 * fps], ['0px 40px', '0px 0px'], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
      }}
    >
      สื่อการเรียนรู้ยุคดิจิทัล
    </Interactive.Div>
  );
};
