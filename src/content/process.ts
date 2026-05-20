export interface ProcessStepData {
  step: string;
  title: string;
  body: string;
  duration?: string;
}

export const processSteps: ProcessStepData[] = [
  {
    step: 'Step 1',
    title: 'Diagnose the opportunity',
    body: 'We look at your audience, your content, your current monetisation, and where the strongest product opportunities likely sit. The output is a short read of what is monetisable now and what is not.',
    duration: 'Week 1',
  },
  {
    step: 'Step 2',
    title: 'Generate and validate product concepts',
    body: 'Synthesise AI surfaces ten tailored ideas. We then filter for demand, fit, and actual sellability before any building begins. The point is to throw out the wrong ideas fast.',
    duration: 'Week 1–2',
  },
  {
    step: 'Step 3',
    title: 'Shape the winning offer',
    body: 'We choose the most promising direction and turn it into a product with a clear promise, structure, and positioning. Pricing, format, and rollout path are decided here.',
    duration: 'Week 2–3',
  },
  {
    step: 'Step 4',
    title: 'Build and prepare to launch',
    body: 'AI handles the majority of execution while we guide quality, packaging, and readiness for rollout. You stay involved on brand alignment and final calls, not production work.',
    duration: 'Week 3–6',
  },
];
