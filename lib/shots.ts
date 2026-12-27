import { SectionKey } from "@/components/overview-cards/OverviewCard"

export type Vec3 = [number, number, number]
export type Shot = { 
    pos: Vec3
    target: Vec3
    anchor?: Vec3
    side?: { 
        h: 'left' | 'right'; 
        v: 'top' | 'bottom' 
    } 
}

export const SHOTS: Record<SectionKey, Shot> = {
  projects: { 
    pos: [5692.37,-547.55,3832.21], 
    target: [160.65,540.39,227.17], 
    anchor: [2713.59, -1045.74, 543.5], 
    side: { h: 'right', v: 'bottom' } },
  experience: { 
    pos: [784.35,1868.19,-6300.65], 
    target: [160.65,540.39,227.17], 
    anchor: [904.19, 201.28, -2368.78], 
    side: { h: 'right', v: 'bottom' }  },
  skills: { 
    pos: [-3997.96,3885.54,-3807.2], 
    target: [160.65,540.39,227.17], 
    anchor: [-421.45, -888.82, -40.55], 
    side: { h: 'right', v: 'bottom' }  },
  about: { 
    pos: [1236.92,3367.33,5408.88], 
    target: [160.65,540.39,227.17], 
    anchor: [894.89, 1337.03, 1084.59], 
    side: { h: 'right', v: 'bottom' }  },
}

export const DEFAULT_SHOT: Shot = {
  pos: [4742.34, 2527.51, 9822.21],
  target: [160.65, 540.39, 227.17],
}


/*
{"pos":[5692.37,-547.55,3832.21],"target":[160.65,540.39,227.17]} - flower
{"pos":[784.35,1868.19,-6300.65],"target":[160.65,540.39,227.17]} - buds/leaves
{"pos":[-3997.96,3885.54,-3807.2],"target":[160.65,540.39,227.17]} - stem
{"pos":[1236.92,3367.33,5408.88],"target":[160.65,540.39,227.17]} - anther/stamen
{"pos":[4742.34,2527.51,9822.21],"target":[160.65,540.39,227.17]} - default
*/

/*
0: 2713.59, 1: -1046.74, 2: 543.5 - projects
0: 904.19, 1: 201.28, 2: -2368.78 - experience
0: -421.46, 1: -888.82, 2: -40.55 - skills
0: 894.89, 1: 1337.03, 2: 1084.59 - about me
*/