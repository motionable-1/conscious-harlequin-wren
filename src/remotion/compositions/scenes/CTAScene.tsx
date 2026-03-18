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
import { FadeInWords, BlurReveal, FadeInChars } from "../../library/components/text/TextAnimation";

const TEAL = "#034F46";
const LAVENDER = "#F0D7FF";
const CREAM = "#FFFFEB";

export const CTAScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Logo entrance
  const logoScale = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 120, mass: 1 },
  });

  const logoOpacity = interpolate(frame, [0, 20], [0, 1], {
    extrapolateRight: "clamp",
  });

  // CTA button entrance
  const btnScale = spring({
    frame: Math.max(0, frame - 50),
    fps,
    config: { damping: 12, stiffness: 160, mass: 0.7 },
  });

  // URL entrance
  const urlOpacity = interpolate(frame, [60, 80], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const urlY = interpolate(frame, [60, 80], [15, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Glowing pulse on the button
  const time = frame / fps;
  const glowIntensity = 0.2 + Math.sin(time * 2) * 0.1;

  // Decorative elements
  const dec1Rotate = frame * 0.5;
  const dec2Rotate = -frame * 0.3;

  return (
    <AbsoluteFill>
      {/* Decorative corner elements */}
      <div
        style={{
          position: "absolute",
          top: 60,
          left: 80,
          width: 80,
          height: 80,
          border: `2px solid ${LAVENDER}44`,
          borderRadius: 20,
          transform: `rotate(${dec1Rotate}deg)`,
          opacity: interpolate(frame, [20, 40], [0, 0.4], { extrapolateRight: "clamp" }),
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 80,
          right: 100,
          width: 60,
          height: 60,
          border: `2px solid ${TEAL}22`,
          borderRadius: 16,
          transform: `rotate(${dec2Rotate}deg)`,
          opacity: interpolate(frame, [25, 45], [0, 0.3], { extrapolateRight: "clamp" }),
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 120,
          right: 140,
          width: 12,
          height: 12,
          borderRadius: "50%",
          backgroundColor: LAVENDER,
          opacity: 0.3 + Math.sin(time * 3) * 0.2,
          transform: `scale(${1 + Math.sin(time * 2) * 0.3})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: 180,
          left: 160,
          width: 8,
          height: 8,
          borderRadius: "50%",
          backgroundColor: TEAL,
          opacity: 0.2 + Math.cos(time * 2.5) * 0.15,
          transform: `scale(${1 + Math.cos(time * 1.8) * 0.25})`,
        }}
      />

      {/* Center content */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
        }}
      >
        {/* Logo icon */}
        <div
          style={{
            opacity: logoOpacity,
            transform: `scale(${logoScale})`,
            display: "flex",
            alignItems: "center",
            gap: 14,
          }}
        >
          <Img
            src="https://api.iconify.design/lucide/audio-waveform.svg?color=%23034F46&width=44"
            width={44}
            height={44}
          />
          <BlurReveal
            stagger={0.04}
            duration={0.5}
            startFrom={5}
            style={{
              fontSize: 32,
              fontWeight: 600,
              color: TEAL,
              letterSpacing: "0.05em",
            }}
          >
            Wispr Flow
          </BlurReveal>
        </div>

        {/* Big tagline */}
        <FadeInWords
          stagger={0.12}
          duration={0.7}
          startFrom={15}
          style={{
            fontSize: 60,
            fontWeight: 700,
            color: TEAL,
            textAlign: "center",
            lineHeight: 1.15,
            textWrap: "balance",
            maxWidth: 700,
          }}
        >
          Start speaking. Stop typing.
        </FadeInWords>

        {/* CTA Button */}
        <div
          style={{
            transform: `scale(${btnScale})`,
            marginTop: 8,
          }}
        >
          <div
            style={{
              padding: "18px 48px",
              borderRadius: 100,
              background: `linear-gradient(135deg, ${TEAL}, ${TEAL}ee)`,
              color: CREAM,
              fontSize: 20,
              fontWeight: 600,
              letterSpacing: "0.03em",
              boxShadow: `0 8px 32px ${TEAL}${Math.round(glowIntensity * 255).toString(16).padStart(2, "0")}, 0 2px 8px ${TEAL}22`,
              display: "flex",
              alignItems: "center",
              gap: 12,
            }}
          >
            <span>Try Wispr Flow Free</span>
            <Img
              src="https://api.iconify.design/lucide/arrow-right.svg?color=%23FFFFEB&width=22"
              width={22}
              height={22}
            />
          </div>
        </div>

        {/* URL */}
        <div
          style={{
            opacity: urlOpacity,
            transform: `translateY(${urlY}px)`,
          }}
        >
          <FadeInChars
            stagger={0.02}
            duration={0.4}
            startFrom={62}
            style={{
              fontSize: 18,
              fontWeight: 500,
              color: `${TEAL}77`,
              letterSpacing: "0.05em",
            }}
          >
            wisprflow.ai
          </FadeInChars>
        </div>
      </div>
    </AbsoluteFill>
  );
};
