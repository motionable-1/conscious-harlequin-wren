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

const MESSY_TEXT = [
  { text: "So, ", filler: true },
  { text: "um, ", filler: true },
  { text: "I think we should ", filler: false },
  { text: "like ", filler: true },
  { text: "probably ", filler: false },
  { text: "move the meeting ", filler: false },
  { text: "to, ", filler: true },
  { text: "uh, ", filler: true },
  { text: "next Tuesday", filler: false },
];

const CLEAN_TEXT = "I think we should move the meeting to next Tuesday.";

export const TextCleanupScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Badge entrance
  const badgeScale = spring({
    frame,
    fps,
    config: { damping: 12, stiffness: 200, mass: 0.6 },
  });

  // Transition from messy to clean
  const cleanupProgress = interpolate(frame, [75, 105], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.inOut(Easing.cubic),
  });

  // Sparkle animation
  const sparkleOpacity = interpolate(frame, [85, 95, 110, 120], [0, 1, 1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Arrow indicator
  const arrowProgress = interpolate(frame, [60, 75], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.out(Easing.cubic),
  });

  // Check mark entrance
  const checkScale = spring({
    frame: Math.max(0, frame - 110),
    fps,
    config: { damping: 10, stiffness: 180, mass: 0.6 },
  });

  return (
    <AbsoluteFill>
      {/* Centered content wrapper */}
      <div
        style={{
          position: "absolute",
          top: "50%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 20,
          width: 850,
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
            src="https://api.iconify.design/lucide/sparkles.svg?color=%23034F46&width=20"
            width={20}
            height={20}
          />
          <FadeInChars
            stagger={0.02}
            duration={0.4}
            startFrom={4}
            style={{ fontSize: 16, fontWeight: 600, color: TEAL, letterSpacing: "0.05em" }}
          >
            INTELLIGENT CLEANUP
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
          AI that polishes your words
        </FadeInWords>

        {/* Before/After cards */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 20,
            width: "100%",
          }}
        >
        {/* "Before" Card */}
        <div
          style={{
            width: "100%",
            padding: "28px 32px",
            backgroundColor: "#ffffff",
            borderRadius: 16,
            border: `1px solid ${TEAL}12`,
            boxShadow: `0 8px 32px ${TEAL}08`,
            opacity: interpolate(frame, [20, 40], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translateY(${interpolate(frame, [20, 40], [30, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            })}px)`,
          }}
        >
          <div style={{ fontSize: 12, fontWeight: 600, color: `${TEAL}55`, letterSpacing: "0.1em", marginBottom: 12 }}>
            WHAT YOU SAID
          </div>
          <div style={{ fontSize: 20, lineHeight: 1.6, color: TEAL }}>
            {MESSY_TEXT.map((segment, i) => {
              const strikethrough = segment.filler && cleanupProgress > 0;
              const fillerOpacity = segment.filler
                ? interpolate(cleanupProgress, [0, 0.5], [1, 0.2], { extrapolateRight: "clamp" })
                : 1;

              const enterDelay = 30 + i * 3;
              const segmentOpacity = interpolate(frame, [enterDelay, enterDelay + 15], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });

              return (
                <span
                  key={i}
                  style={{
                    opacity: segmentOpacity * fillerOpacity,
                    textDecoration: strikethrough ? "line-through" : "none",
                    textDecorationColor: "#ef4444",
                    color: segment.filler ? "#ef4444" : TEAL,
                    fontWeight: segment.filler ? 400 : 500,
                    transition: "none",
                  }}
                >
                  {segment.text}
                </span>
              );
            })}
          </div>
        </div>

        {/* Arrow / Sparkles */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 8,
            opacity: arrowProgress,
            transform: `scale(${arrowProgress})`,
          }}
        >
          <Img
            src="https://api.iconify.design/lucide/sparkles.svg?color=%23F0D7FF&width=28"
            width={28}
            height={28}
            style={{
              opacity: sparkleOpacity,
              transform: `rotate(${frame * 2}deg)`,
            }}
          />
          <Img
            src="https://api.iconify.design/lucide/arrow-down.svg?color=%23034F46&width=28"
            width={28}
            height={28}
          />
          <Img
            src="https://api.iconify.design/lucide/sparkles.svg?color=%23F0D7FF&width=28"
            width={28}
            height={28}
            style={{
              opacity: sparkleOpacity,
              transform: `rotate(${-frame * 2}deg)`,
            }}
          />
        </div>

        {/* "After" Card */}
        <div
          style={{
            width: "100%",
            padding: "28px 32px",
            backgroundColor: `${TEAL}08`,
            borderRadius: 16,
            border: `2px solid ${TEAL}22`,
            boxShadow: `0 8px 32px ${TEAL}12`,
            opacity: interpolate(frame, [65, 85], [0, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `translateY(${interpolate(frame, [65, 85], [30, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.out(Easing.cubic),
            })}px)`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 8,
              marginBottom: 12,
            }}
          >
            <div style={{ fontSize: 12, fontWeight: 600, color: `${TEAL}55`, letterSpacing: "0.1em" }}>
              WHAT WISPR WROTE
            </div>
            <div
              style={{
                transform: `scale(${checkScale})`,
                display: "flex",
              }}
            >
              <Img
                src="https://api.iconify.design/lucide/check-circle.svg?color=%23034F46&width=18"
                width={18}
                height={18}
              />
            </div>
          </div>
          <div
            style={{
              fontSize: 20,
              lineHeight: 1.6,
              color: TEAL,
              fontWeight: 500,
              opacity: interpolate(cleanupProgress, [0.3, 1], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              }),
            }}
          >
            {CLEAN_TEXT}
          </div>
        </div>
      </div>
      </div>
    </AbsoluteFill>
  );
};
