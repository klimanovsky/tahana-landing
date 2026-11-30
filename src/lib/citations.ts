/** Source ids in citation-number order: by first citation, then the uncited ones. */
export const citationOrder = <T>(groups: readonly (readonly T[])[], all: readonly T[]): T[] => [
  ...new Set([...groups.flat(), ...all]),
];
