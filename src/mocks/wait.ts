// The fake backends' response time, until the real backend is connected (#43).
export const wait = (ms: number = 0) =>
  new Promise<void>((resolve) => setTimeout(resolve, ms));
