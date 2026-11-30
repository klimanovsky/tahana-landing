import { describe, expect, it } from 'vitest';
import { citationOrder } from '../../src/lib/citations';

describe('citationOrder', () => {
  it('numbers sources by first citation, then appends uncited ones', () => {
    expect(citationOrder([['c', 'b'], ['b', 'd']], ['a', 'b', 'c', 'd', 'e'])).toEqual(['c', 'b', 'd', 'a', 'e']);
  });
});
