import { describe, it, expect, vi, beforeEach, afterEach } from 'vitest';
import { startKeepAlive } from '../utils/keepAlive.js';

describe('KeepAlive Utility Suite', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.restoreAllMocks();
  });

  afterEach(() => {
    vi.useRealTimers();
    vi.unstubAllGlobals();
  });

  it('returns null when KEEP_ALIVE_URL is not provided or NODE_ENV is test', () => {
    expect(startKeepAlive({ url: undefined, nodeEnv: 'production' })).toBeNull();
    expect(
      startKeepAlive({ url: 'https://example.up.railway.app/api/health', nodeEnv: 'test' })
    ).toBeNull();
  });

  it('pings target health URL periodically and stops cleanly', async () => {
    const fetchMock = vi.fn().mockResolvedValue({ ok: true, status: 200 });
    vi.stubGlobal('fetch', fetchMock);

    const handle = startKeepAlive({
      url: 'https://example.up.railway.app/api/health',
      intervalMs: 60_000,
      nodeEnv: 'production',
    });

    expect(handle).not.toBeNull();
    expect(await handle!.pingOnce()).toBe(true);
    expect(fetchMock).toHaveBeenCalledTimes(1);

    await vi.advanceTimersByTimeAsync(60_000);
    expect(fetchMock).toHaveBeenCalledTimes(2);

    handle!.stop();
    await vi.advanceTimersByTimeAsync(120_000);
    expect(fetchMock).toHaveBeenCalledTimes(2);
  });

  it('returns false on non-2xx responses or network errors without throwing', async () => {
    const fetchMock = vi
      .fn()
      .mockResolvedValueOnce({ ok: false, status: 503 })
      .mockRejectedValueOnce(new Error('Network error'));
    vi.stubGlobal('fetch', fetchMock);

    const handle = startKeepAlive({
      url: 'https://example.up.railway.app/api/health',
      intervalMs: 60_000,
      nodeEnv: 'production',
    });

    expect(await handle!.pingOnce()).toBe(false);
    expect(await handle!.pingOnce()).toBe(false);
    handle!.stop();
  });
});
