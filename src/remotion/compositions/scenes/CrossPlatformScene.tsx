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

const TEAL = "#034F46";
const LAVENDER = "#F0D7FF";

interface PlatformCardProps {
  icon: string;
  label: string;
  delay: number;
  index: number;
}

const PlatformCard: React.FC<PlatformCardProps> = ({ icon, label, delay, index }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardScale = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 12, stiffness: 150, mass: 0.7 },
  });

  const cardOpacity = interpolate(frame, [delay, delay + 15], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const floatY = Math.sin((frame + index * 20) / fps * 1.5) * 4;

  const checkDelay = delay + 25;
  const checkScale = spring({
    frame: Math.max(0, frame - checkDelay),
    fps,
    config: { damping: 10, stiffness: 200, mass: 0.5 },
  });

  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 16,
        opacity: cardOpacity,
        transform: `scale(${cardScale}) translateY(${floatY}px)`,
      }}
    >
      <div
        style={{
          width: 120,
          height: 120,
          borderRadius: 28,
          backgroundColor: "#ffffff",
          border: `1px solid ${TEAL}12`,
          boxShadow: `0 12px 40px ${TEAL}10`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          position: "relative",
        }}
      >
        <Img
          src={icon}
          width={52}
          height={52}
        />
        {/* Check badge */}
        <div
          style={{
            position: "absolute",
            top: -6,
            right: -6,
            width: 28,
            height: 28,
            borderRadius: "50%",
            backgroundColor: TEAL,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transform: `scale(${checkScale})`,
            boxShadow: `0 4px 12px ${TEAL}33`,
          }}
        >
          <Img
            src="https://api.iconify.design/lucide/check.svg?color=%23FFFFEB&width=16"
            width={16}
            height={16}
          />
        </div>
      </div>
      <div
        style={{
          fontSize: 18,
          fontWeight: 600,
          color: TEAL,
          letterSpacing: "0.02em",
        }}
      >
        {label}
      </div>
    </div>
  );
};

const ConnectingLine: React.FC<{ fromIndex: number; progress: number }> = ({ fromIndex, progress }) => {
  const width = 40;
  return (
    <div
      style={{
        width,
        height: 2,
        backgroundColor: LAVENDER,
        borderRadius: 1,
        transform: `scaleX(${progress})`,
        transformOrigin: "left",
        alignSelf: "center",
        marginTop: -52,
      }}
    />
  );
};

export const CrossPlatformScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const badgeScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 200, mass: 0.6 },
  });

  const platforms = [
    { icon: "https://api.iconify.design/logos/apple.svg?width=52", label: "Mac", delay: 25 },
    { icon: "https://api.iconify.design/logos/microsoft-windows-icon.svg?width=52", label: "Windows", delay: 35 },
    { icon: "https://api.iconify.design/logos/apple.svg?width=52", label: "iPhone", delay: 45 },
    { icon: "https://api.iconify.design/logos/android-icon.svg?width=52", label: "Android", delay: 55 },
  ];

  // Connecting lines progress
  const lineProgress = (index: number) =>
    interpolate(frame, [40 + index * 10, 55 + index * 10], [0, 1], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.out(Easing.cubic),
    });

  // Bottom tagline
  const taglineOpacity = interpolate(frame, [80, 100], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const taglineY = interpolate(frame, [80, 100], [20, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  return (
    <AbsoluteFill>
      {/* Centered content wrapper */}
      <div
        style={{
          position: "absolute",
          top: "52%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 28,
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
            src="https://api.iconify.design/lucide/monitor-smartphone.svg?color=%23034F46&width=20"
            width={20}
            height={20}
          />
          <FadeInChars
            stagger={0.02}
            duration={0.4}
            startFrom={4}
            style={{ fontSize: 16, fontWeight: 600, color: TEAL, letterSpacing: "0.05em" }}
          >
            CROSS-PLATFORM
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
          Works everywhere you do
        </FadeInWords>

        {/* Platform cards */}
        <div
          style={{
            display: "flex",
            alignItems: "flex-start",
            gap: 48,
            marginTop: 12,
          }}
        >
          {platforms.map((platform, i) => (
            <React.Fragment key={platform.label}>
              <PlatformCard
                icon={platform.icon}
                label={platform.label}
                delay={platform.delay}
                index={i}
              />
              {i < platforms.length - 1 && (
                <ConnectingLine fromIndex={i} progress={lineProgress(i)} />
              )}
            </React.Fragment>
          ))}
        </div>

        {/* Bottom tagline */}
        <div
          style={{
            transform: `translateY(${taglineY}px)`,
            opacity: taglineOpacity,
            textAlign: "center",
            marginTop: 12,
          }}
        >
          <FadeInWords
            stagger={0.08}
            duration={0.5}
            startFrom={82}
            style={{
              fontSize: 22,
              fontWeight: 400,
              color: `${TEAL}88`,
              textWrap: "balance",
              maxWidth: 500,
            }}
          >
            One voice, every platform — seamlessly connected
          </FadeInWords>
        </div>
      </div>
    </AbsoluteFill>
  );
};
