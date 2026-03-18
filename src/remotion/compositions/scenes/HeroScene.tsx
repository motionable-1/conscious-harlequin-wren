import React from "react";
import {
  AbsoluteFill,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
  Img,
} from "remotion";
import { FadeInWords, BlurReveal } from "../../library/components/text/TextAnimation";

const TEAL = "#034F46";
const LAVENDER = "#F0D7FF";

const WaveformBar: React.FC<{ index: number; total: number }> = ({ index, total }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const time = frame / fps;
  const height = 20 + Math.sin(time * 3 + index * 0.8) * 15 + Math.cos(time * 2 + index * 1.2) * 10;

  const barOpacity = interpolate(frame, [15 + index * 2, 30 + index * 2], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  const barScale = spring({
    frame: Math.max(0, frame - 15 - index * 2),
    fps,
    config: { damping: 12, stiffness: 100, mass: 0.8 },
  });

  return (
    <div
      style={{
        width: 4,
        height: height,
        backgroundColor: LAVENDER,
        borderRadius: 2,
        opacity: barOpacity,
        transform: `scaleY(${barScale})`,
        transformOrigin: "center",
      }}
    />
  );
};

export const HeroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo / Brand mark animation
  const logoScale = spring({
    frame,
    fps,
    config: { damping: 15, stiffness: 120, mass: 1 },
  });

  const logoOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Waveform icon entrance
  const micScale = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 12, stiffness: 150, mass: 0.8 },
  });

  // Tagline underline
  const underlineWidth = interpolate(frame, [55, 80], [0, 100], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 32,
        }}
      >
        {/* Mic icon + waveform */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            opacity: logoOpacity,
            transform: `scale(${micScale})`,
          }}
        >
          <Img
            src="https://api.iconify.design/lucide/mic.svg?color=%23034F46&width=56"
            width={56}
            height={56}
            style={{ filter: "drop-shadow(0 4px 12px rgba(3,79,70,0.2))" }}
          />
          <div style={{ display: "flex", alignItems: "center", gap: 3 }}>
            {Array.from({ length: 12 }).map((_, i) => (
              <WaveformBar key={i} index={i} total={12} />
            ))}
          </div>
        </div>

        {/* Brand Name */}
        <div
          style={{
            opacity: logoOpacity,
            transform: `scale(${logoScale})`,
          }}
        >
          <BlurReveal
            stagger={0.04}
            duration={0.6}
            startFrom={5}
            style={{
              fontSize: 28,
              fontWeight: 500,
              color: TEAL,
              letterSpacing: "0.15em",
              textTransform: "uppercase",
            }}
          >
            Wispr Flow
          </BlurReveal>
        </div>

        {/* Main Tagline */}
        <div style={{ position: "relative" }}>
          <FadeInWords
            stagger={0.12}
            duration={0.7}
            startFrom={20}
            style={{
              fontSize: 72,
              fontWeight: 700,
              color: TEAL,
              textAlign: "center",
              lineHeight: 1.1,
              textWrap: "balance",
              maxWidth: 800,
            }}
          >
            Don't type, just speak
          </FadeInWords>

          {/* Animated underline */}
          <div
            style={{
              position: "absolute",
              bottom: -8,
              left: "50%",
              transform: "translateX(-50%)",
              width: `${underlineWidth}%`,
              height: 4,
              backgroundColor: LAVENDER,
              borderRadius: 2,
            }}
          />
        </div>

        {/* Subtitle */}
        <FadeInWords
          stagger={0.08}
          duration={0.5}
          startFrom={45}
          style={{
            fontSize: 24,
            fontWeight: 400,
            color: `${TEAL}99`,
            textAlign: "center",
            maxWidth: 600,
            textWrap: "balance",
          }}
        >
          Your voice, transformed into polished writing — instantly
        </FadeInWords>
      </div>
    </AbsoluteFill>
  );
};
