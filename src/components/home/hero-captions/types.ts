import type { MachineCopy, MissionStep } from "@/components/ui/mission-machine";

/** Extra microcopy the caption variants use (messages: Hero.captions). */
export interface CaptionCopy {
  codes: Record<MissionStep, string>;
  timing: Record<MissionStep, string>;
}

export interface CaptionProps {
  copy: MachineCopy;
  captions: CaptionCopy;
  steps: MissionStep[];
  active: MissionStep;
  index: number;
  onSelect: (step: MissionStep) => void;
}
