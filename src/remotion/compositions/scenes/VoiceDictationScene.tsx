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
import { FadeInWords, FadeInChars } from "../../library/components/text/TextAnimation";
import { Typewriter } from "../../library/components/text/Typewriter";

const TEAL = "#034F46";
const LAVENDER = "#F0D7FF";
const CREAM = "#FFFFEB";

const PulsingMic: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const time = frame / fps;

  const pulse = 1 + Math.sin(time * 4) * 0.12;
  const ringScale = 1 + Math.sin(time * 2) * 0.3;
  const ringOpacity = 0.15 + Math.sin(time * 2) * 0.1;

  const enterScale = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.8 },
  });

  return (
    <div
      style={{
        position: "relative",
        width: 80,
        height: 80,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        transform: `scale(${enterScale})`,
      }}
    >
      {/* Pulsing rings */}
      {[1, 2, 3].map((ring) => (
        <div
          key={ring}
          style={{
            position: "absolute",
            inset: -ring * 12,
            borderRadius: "50%",
            border: `2px solid ${TEAL}`,
            opacity: ringOpacity / ring,
            transform: `scale(${ringScale + ring * 0.05})`,
          }}
        />
      ))}
      {/* Mic circle */}
      <div
        style={{
          width: 80,
          height: 80,
          borderRadius: "50%",
          background: `linear-gradient(135deg, ${TEAL}, ${TEAL}dd)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${pulse})`,
          boxShadow: `0 8px 32px ${TEAL}33`,
        }}
      >
        <Img
          src="https://api.iconify.design/lucide/mic.svg?color=%23FFFFEB&width=36"
          width={36}
          height={36}
        />
      </div>
    </div>
  );
};

export const VoiceDictationScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Window entrance
  const windowY = interpolate(frame, [15, 45], [60, 0], {
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });
  const windowOpacity = interpolate(frame, [15, 35], [0, 1], {
    extrapolateRight: "clamp",
  });

  // Feature badge entrance
  const badgeScale = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 12, stiffness: 200, mass: 0.6 },
  });

  return (
    <AbsoluteFill>
      {/* Centered content wrapper */}
      <div
        style={{
          position: "absolute",
          top: "51%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          width: 900,
        }}
      >
        {/* Feature badge */}
        <div
          style={{
            transform: `scale(${badgeScale})`,
            display: "flex",
            alignItems: "center",
            gap: 10,
            padding: "10px 24px",
            borderRadius: 100,
            backgroundColor: `${LAVENDER}66`,
            border: `1px solid ${LAVENDER}`,
          }}
        >
          <Img
            src="https://api.iconify.design/lucide/mic.svg?color=%23034F46&width=20"
            width={20}
            height={20}
          />
          <FadeInChars
            stagger={0.02}
            duration={0.4}
            startFrom={12}
            style={{ fontSize: 16, fontWeight: 600, color: TEAL, letterSpacing: "0.05em" }}
          >
            VOICE DICTATION
          </FadeInChars>
        </div>

        {/* Main headline */}
        <FadeInWords
          stagger={0.1}
          duration={0.6}
          startFrom={8}
          style={{
            fontSize: 48,
            fontWeight: 700,
            color: TEAL,
            textAlign: "center",
            textWrap: "balance",
          }}
        >
          Speak naturally, write effortlessly
        </FadeInWords>

        {/* Demo window */}
        <div
          style={{
            transform: `translateY(${windowY}px)`,
            opacity: windowOpacity,
            width: 800,
          }}
        >
        {/* macOS Window */}
        <div
          style={{
            backgroundColor: "#ffffff",
            borderRadius: 16,
            boxShadow: `0 20px 60px ${TEAL}15, 0 4px 20px ${TEAL}08`,
            border: `1px solid ${TEAL}15`,
            overflow: "hidden",
          }}
        >
          {/* Title bar */}
          <div
            style={{
              height: 44,
              backgroundColor: `${CREAM}`,
              borderBottom: `1px solid ${TEAL}10`,
              display: "flex",
              alignItems: "center",
              padding: "0 16px",
              gap: 8,
            }}
          >
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#FF5F56" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#FFBD2E" }} />
            <div style={{ width: 12, height: 12, borderRadius: "50%", backgroundColor: "#27C93F" }} />
            <div
              style={{
                flex: 1,
                textAlign: "center",
                fontSize: 13,
                color: `${TEAL}77`,
                fontWeight: 500,
              }}
            >
              Email — Draft
            </div>
          </div>

          {/* Content area */}
          <div style={{ padding: 32, minHeight: 240 }}>
            {/* Mic indicator */}
            <div
              style={{
                position: "absolute",
                right: 48,
                top: 70,
              }}
            >
              <PulsingMic />
            </div>

            <div style={{ fontSize: 14, color: `${TEAL}55`, marginBottom: 12, fontWeight: 500 }}>
              To: team@company.com
            </div>
            <div style={{ fontSize: 14, color: `${TEAL}55`, marginBottom: 20, fontWeight: 500 }}>
              Subject: Q3 Update
            </div>

            <Typewriter
              text="Hi team, I wanted to share a quick update on our Q3 progress. We've exceeded our targets by 15% and the new product launch has been incredibly well received by our customers..."
              speed={0.03}
              delay={1.2}
              cursor
              cursorChar="|"
              style={{
                fontSize: 18,
                lineHeight: 1.7,
                color: TEAL,
                fontWeight: 400,
              }}
              cursorStyle={{ color: LAVENDER, fontWeight: 300 }}
            />
          </div>
        </div>
      </div>
      </div>
    </AbsoluteFill>
  );
};
