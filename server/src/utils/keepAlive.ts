import { logger } from './logger.js';

export interface KeepAliveOptions {
  url?: string;
  intervalMs?: number;
  nodeEnv?: string;
  timeoutMs?: number;
}

export interface KeepAliveHandle {
  stop: () => void;
  pingOnce: () => Promise<boolean>;
}

/**
 * Starts an optional periodic HTTP GET health ping to KEEP_ALIVE_URL (e.g. for PaaS free tiers).
 * Uses `unref()` on the timer so it never blocks process shutdown and cleans up via `stop()`.
 */
export function startKeepAlive(options: KeepAliveOptions): KeepAliveHandle | null {
  const {
    url,
    intervalMs = 9 * 60 * 1000,
    nodeEnv = process.env.NODE_ENV,
    timeoutMs = 10_000,
  } = options;

  if (!url || nodeEnv === 'test') {
    return null;
  }

  const pingOnce = async (): Promise<boolean> => {
    const controller = new AbortController();
    const abortTimer = setTimeout(() => controller.abort(), timeoutMs);
    try {
      const response = await fetch(url, {
        method: 'GET',
        signal: controller.signal,
        headers: { 'User-Agent': 'CorpVerse-KeepAlive/1.0' },
      });
      if (!response.ok) {
        logger.warn(`[KeepAlive] Health ping returned HTTP ${response.status}`, { url });
        return false;
      }
      logger.debug('[KeepAlive] Health ping succeeded', { url, status: response.status });
      return true;
    } catch (err) {
      logger.warn(`[KeepAlive] Health ping failed: ${(err as Error).message}`, { url });
      return false;
    } finally {
      clearTimeout(abortTimer);
    }
  };

  const timer = setInterval(() => {
    void pingOnce();
  }, intervalMs);
  timer.unref?.();

  logger.info(`[KeepAlive] Scheduled periodic health ping every ${Math.round(intervalMs / 1000)}s`, {
    url,
  });

  return {
    stop: () => {
      clearInterval(timer);
    },
    pingOnce,
  };
}
