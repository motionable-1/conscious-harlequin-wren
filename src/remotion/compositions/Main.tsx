import React from "react";
import {
  AbsoluteFill,
  Artifact,
  useCurrentFrame,
  Audio,
  Sequence,
} from "remotion";
import {
  TransitionSeries,
  linearTiming,
} from "@remotion/transitions";
import { loadFont as loadInter } from "@remotion/google-fonts/Inter";

import { Background } from "./scenes/Background";
import { HeroScene } from "./scenes/HeroScene";
import { VoiceDictationScene } from "./scenes/VoiceDictationScene";
import { TextCleanupScene } from "./scenes/TextCleanupScene";
import { CrossPlatformScene } from "./scenes/CrossPlatformScene";
import { CTAScene } from "./scenes/CTAScene";
import {
  getPresentation,
} from "../library/components/layout/Transition";

// Load fonts
const { fontFamily: interFamily } = loadInter("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["latin"],
});

// Scene durations in frames (30fps)
const HERO_DURATION = 120;        // 4s
const DICTATION_DURATION = 180;   // 6s
const CLEANUP_DURATION = 165;     // 5.5s
const PLATFORM_DURATION = 150;    // 5s
const CTA_DURATION = 135;         // 4.5s + 1s buffer

// Transition durations
const T_DURATION = 20;

// Total: 120+180+165+150+135 - 4*20 = 750 - 80 = 670 frames

const WHOOSH_SFX = "https://pub-e3bfc0083b0644b296a7080b21024c5f.r2.dev/sfx/1773763408458_67z1i2au3u4_sfx_soft_futuristic_UI_whoosh_tran.mp3";
const CHIME_SFX = "https://pub-e3bfc0083b0644b296a7080b21024c5f.r2.dev/sfx/1773763456364_uybyjr7an0g_sfx_gentle_soft_notification_chime.mp3";

export const Main: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <>
      {frame === 0 && (
        <Artifact content={Artifact.Thumbnail} filename="thumbnail.jpeg" />
      )}

      {/* Global font wrapper */}
      <AbsoluteFill
        style={{
          fontFamily: `${interFamily}, system-ui, sans-serif`,
        }}
      >
        {/* Persistent animated background */}
        <Background />

        {/* Scene transitions */}
        <TransitionSeries>
          {/* Scene 1: Hero */}
          <TransitionSeries.Sequence durationInFrames={HERO_DURATION}>
            <HeroScene />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={getPresentation("blurDissolve")}
            timing={linearTiming({ durationInFrames: T_DURATION })}
          />

          {/* Scene 2: Voice Dictation */}
          <TransitionSeries.Sequence durationInFrames={DICTATION_DURATION}>
            <VoiceDictationScene />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={getPresentation("blurDissolve")}
            timing={linearTiming({ durationInFrames: T_DURATION })}
          />

          {/* Scene 3: Text Cleanup */}
          <TransitionSeries.Sequence durationInFrames={CLEANUP_DURATION}>
            <TextCleanupScene />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={getPresentation("blurDissolve")}
            timing={linearTiming({ durationInFrames: T_DURATION })}
          />

          {/* Scene 4: Cross-Platform */}
          <TransitionSeries.Sequence durationInFrames={PLATFORM_DURATION}>
            <CrossPlatformScene />
          </TransitionSeries.Sequence>

          <TransitionSeries.Transition
            presentation={getPresentation("blurDissolve")}
            timing={linearTiming({ durationInFrames: T_DURATION })}
          />

          {/* Scene 5: CTA */}
          <TransitionSeries.Sequence durationInFrames={CTA_DURATION}>
            <CTAScene />
          </TransitionSeries.Sequence>
        </TransitionSeries>

        {/* Sound Effects - transition whooshes */}
        <Sequence from={HERO_DURATION - T_DURATION}>
          <Audio src={WHOOSH_SFX} volume={0.25} />
        </Sequence>
        <Sequence from={HERO_DURATION + DICTATION_DURATION - 2 * T_DURATION}>
          <Audio src={WHOOSH_SFX} volume={0.25} />
        </Sequence>
        <Sequence from={HERO_DURATION + DICTATION_DURATION + CLEANUP_DURATION - 3 * T_DURATION}>
          <Audio src={WHOOSH_SFX} volume={0.25} />
        </Sequence>
        <Sequence from={HERO_DURATION + DICTATION_DURATION + CLEANUP_DURATION + PLATFORM_DURATION - 4 * T_DURATION}>
          <Audio src={WHOOSH_SFX} volume={0.25} />
        </Sequence>

        {/* Chime on CTA button appear */}
        <Sequence from={HERO_DURATION + DICTATION_DURATION + CLEANUP_DURATION + PLATFORM_DURATION - 4 * T_DURATION + 50}>
          <Audio src={CHIME_SFX} volume={0.3} />
        </Sequence>

        {/* Subtle vignette overlay */}
        <AbsoluteFill
          style={{
            background: "radial-gradient(ellipse at center, transparent 50%, rgba(3,79,70,0.06) 100%)",
            pointerEvents: "none",
          }}
        />
      </AbsoluteFill>
    </>
  );
};
