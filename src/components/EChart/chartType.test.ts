import { describe, expect, it } from 'vitest';

import { CHART_SIZE, CHART_WEIGHT } from './chartType';

describe('chartType', () => {
  it('gives the type steps as pixel numbers a chart can use', () => {
    expect(CHART_SIZE).toEqual({
      caption: 11,
      bodySmall: 12,
      body: 13,
      bodyLarge: 14,
      displayLarge: 30,
    });
  });

  it('gives the weights as numbers', () => {
    expect(CHART_WEIGHT).toEqual({ regular: 400, medium: 500, semibold: 600, bold: 700 });
  });
});
