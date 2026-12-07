/** Lightweight client/server logger wrapper. */
export const logger = {
  log: (...args: unknown[]) => {
    if (process.env.NODE_ENV !== "production") {
      console.log(...args);
    }
  },
  info: (...args: unknown[]) => {
    if (process.env.NODE_ENV !== "production") {
      console.info(...args);
    }
  },
  warn: (...args: unknown[]) => {
    console.warn(...args);
  },
  error: (...args: unknown[]) => {
    console.error(...args);
  },
  logUnexpectedError: (context: string, error: unknown, extra?: unknown) => {
    console.error(`[helvety] ${context}:`, error, ...(extra ? [extra] : []));
  },
};
