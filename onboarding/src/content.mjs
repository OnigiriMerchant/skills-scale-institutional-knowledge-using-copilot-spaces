// Single source of truth for the whole program.
// build.mjs validates this object (bilingual completeness, id references,
// quiz answer ranges) and injects it into both HTML targets and the guide.

import { ui } from './content/ui.mjs';
import { resources } from './content/resources.mjs';
import { glossary } from './content/glossary.mjs';
import { gates } from './content/gates.mjs';
import { streetQuiz } from './content/street.mjs';
import { day1 } from './content/day1.mjs';
import { day2 } from './content/day2.mjs';
import { day3 } from './content/day3.mjs';
import { day4 } from './content/day4.mjs';
import { day5 } from './content/day5.mjs';

export const CONTENT = {
  meta: {
    version: '1.0.0',
    updated: '2026-08',
    program: {
      en: 'Roche Japan Citizen Developer Workshop — self-learning pre-read',
      ja: 'ロシュ・ジャパン シチズンデベロッパー・ワークショップ 事前学習',
    },
  },
  ui,
  days: [day1, day2, day3, day4, day5],
  streetQuiz,
  resources,
  glossary,
  gates,
};
