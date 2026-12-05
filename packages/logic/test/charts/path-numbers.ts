/** Reads every number of an SVG path, in order. */
export const pathNumbers = (path: string): number[] => (path.match(/-?\d+(?:\.\d+)?/g) ?? []).map(Number)
