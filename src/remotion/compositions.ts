import { Main } from "./compositions/Main";

// Total duration:
// Scenes: 120 + 180 + 165 + 150 + 135 = 750
// Transitions: 4 * 20 = 80
// Total: 750 - 80 = 670 frames @ 30fps = ~22.3s
export const composition = {
  id: "Main",
  component: Main,
  durationInFrames: 670,
  fps: 30,
  width: 1920,
  height: 1080,
};
