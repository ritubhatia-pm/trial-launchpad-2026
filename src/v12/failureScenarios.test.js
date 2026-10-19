import { describe, expect, it } from 'vitest';
import {
  getFailureScenarioFromSearch,
  getFailureScenarios,
  V12_FAILURE_SCENARIOS,
} from './failureScenarios';

describe('V12 failure scenarios', () => {
  it('keeps scenario ids unique', () => {
    const ids = V12_FAILURE_SCENARIOS.map((scenario) => scenario.id);
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('shows the retail classification scenario only in retail', () => {
    expect(
      getFailureScenarios('default').some(
        (scenario) => scenario.id === 'industry-uncertain',
      ),
    ).toBe(false);
    expect(
      getFailureScenarios('retail').some(
        (scenario) => scenario.id === 'industry-uncertain',
      ),
    ).toBe(true);
  });

  it('restores a known scenario from the URL', () => {
    expect(
      getFailureScenarioFromSearch(
        '?v12Fail=snapshot-unavailable',
        'default',
      ).id,
    ).toBe('snapshot-unavailable');
  });

  it('falls back to the first applicable scenario', () => {
    expect(
      getFailureScenarioFromSearch('?v12Fail=industry-uncertain', 'default')
        .id,
    ).toBe('invalid-website');
    expect(getFailureScenarioFromSearch('', 'retail').id).toBe(
      'invalid-website',
    );
  });
});
