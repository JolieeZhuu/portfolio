import { SectionKey } from "@/components/overview-cards/OverviewCard"

export type Vec3 = [number, number, number]
export type Shot = { pos: Vec3; target: Vec3 }

export const SHOTS: Record<SectionKey, Shot> = {
  projects:   { pos: [5188.42,4056.78,3688.78], target: [160.65,540.39,227.17] },
  experience: { pos: [4680.7,-2370.47,-3166.49], target: [160.65,540.39,227.17] },
  skills:     { pos: [4257.7,-3357.37,-2678.44], target: [160.65,540.39,227.17] },
  about:      { pos: [5585.17,4331.6,1221.65], target: [160.65,540.39,227.17] },
}

export const DEFAULT_SHOT: Shot = {
  pos: [4742.34, 2527.51, 9822.21],
  target: [160.65, 540.39, 227.17],
}


/*
{"pos":[5188.42,4056.78,3688.78],"target":[160.65,540.39,227.17]} - flower
{"pos":[4680.7,-2370.47,-3166.49],"target":[160.65,540.39,227.17]} - buds/leaves
{"pos":[5585.17,4331.6,1221.65],"target":[160.65,540.39,227.17]} - anther/stamen
{"pos":[4257.7,-3357.37,-2678.44],"target":[160.65,540.39,227.17]} - stem
{"pos":[4742.34,2527.51,9822.21],"target":[160.65,540.39,227.17]} - default
*/