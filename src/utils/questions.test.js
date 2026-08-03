import { describe, expect, it } from 'vitest';

import { DIFFICULTIES, generateQuestion } from './questions.js';

describe('generateQuestion', () => {
  it.each(Object.keys(DIFFICULTIES))('produces a valid %s equation', (difficulty) => {
    for (let index = 0; index < 100; index += 1) {
      const question = generateQuestion(difficulty);
      const [left, operator, right] = question.text.split(' ');
      const a = Number(left);
      const b = Number(right);
      const expected = {
        '+': a + b,
        '-': a - b,
        '×': a * b,
        '÷': a / b,
      }[operator];

      expect(question.answer).toBe(expected);
      expect(Number.isInteger(question.answer)).toBe(true);
    }
  });
});
