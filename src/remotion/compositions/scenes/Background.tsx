import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  Easing,
} from "remotion";

const CREAM = "#FFFFEB";
const TEAL = "#034F46";
const LAVENDER = "#F0D7FF";

const FloatingOrb: React.FC<{
  x: number;
  y: number;
  size: number;
  color: string;
  speed: number;
  delay: number;
}> = ({ x, y, size, color, speed, delay }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const time = (frame + delay) / fps;
  const floatY = Math.sin(time * speed) * 12;
  const floatX = Math.cos(time * speed * 0.7) * 8;
  const scale = 1 + Math.sin(time * speed * 0.5) * 0.08;

  const fadeIn = interpolate(frame, [0, 40], [0, 0.6], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <div
      style={{
        position: "absolute",
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        borderRadius: "50%",
        background: `radial-gradient(circle, ${color}44, ${color}11, transparent)`,
        transform: `translate(${floatX}px, ${floatY}px) scale(${scale})`,
        opacity: fadeIn,
        filter: `blur(${size * 0.15}px)`,
      }}
    />
  );
};

export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const time = frame / fps;
  const gradientShift = Math.sin(time * 0.3) * 5;

  return (
    <AbsoluteFill style={{ backgroundColor: CREAM }}>
      {/* Subtle animated gradient overlay */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          background: `
            radial-gradient(ellipse at ${30 + gradientShift}% ${20 + gradientShift * 0.5}%, ${TEAL}12, transparent 55%),
            radial-gradient(ellipse at ${70 - gradientShift}% ${65 + gradientShift * 0.3}%, ${LAVENDER}22, transparent 50%),
            radial-gradient(ellipse at 50% 90%, ${TEAL}08, transparent 40%)
          `,
        }}
      />

      {/* Floating orbs */}
      <FloatingOrb x={15} y={20} size={300} color={LAVENDER} speed={0.5} delay={0} />
      <FloatingOrb x={75} y={60} size={250} color={TEAL} speed={0.4} delay={30} />
      <FloatingOrb x={50} y={10} size={200} color={LAVENDER} speed={0.6} delay={60} />
      <FloatingOrb x={85} y={15} size={180} color={TEAL} speed={0.35} delay={90} />
      <FloatingOrb x={10} y={75} size={220} color={LAVENDER} speed={0.45} delay={45} />

      {/* Subtle noise texture */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: 0.03,
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
          backgroundSize: "200px 200px",
        }}
      />
    </AbsoluteFill>
  );
};
