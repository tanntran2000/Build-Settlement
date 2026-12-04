import { beforeEach, describe, expect, it, vi } from 'vitest';
import type { Component } from 'svelte';
import { errorLog } from '../error-log.js';
import { lazyPanel } from '../lazy-panel.js';

vi.mock('../error-log.js', () => ({ errorLog: { record: vi.fn() } }));

const Fake: Component = () => ({});
beforeEach(() => vi.clearAllMocks());

describe('lazyPanel', () => {
  it('caches a loaded component', async () => {
    const load = vi.fn(async () => ({ default: Fake }));
    const panel = lazyPanel('Fake', load);
    expect(panel.current()).toBeUndefined();
    expect(await panel.load()).toBe(Fake);
    expect(await panel.load()).toBe(Fake);
    expect(load).toHaveBeenCalledTimes(1);
    expect(panel.current()).toBe(Fake);
    expect(errorLog.record).not.toHaveBeenCalled();
  });

  it('does not cache a failure and logs it once', async () => {
    const load = vi.fn<() => Promise<{ default: Component }>>()
      .mockRejectedValueOnce(new Error('load failed'))
      .mockResolvedValueOnce({ default: Fake });
    const panel = lazyPanel('Fake', load);
    await expect(panel.load()).rejects.toThrow('load failed');
    expect(errorLog.record).toHaveBeenCalledTimes(1);
    expect(errorLog.record).toHaveBeenCalledWith('RUNTIME', 'PANEL_LOAD_FAILED');
    expect(panel.current()).toBeUndefined();
    expect(await panel.load()).toBe(Fake);
    expect(panel.current()).toBe(Fake);
    expect(load).toHaveBeenCalledTimes(2);
    expect(errorLog.record).toHaveBeenCalledTimes(1);
  });

  it('shares one pending load', async () => {
    let resolve!: (value: { default: Component }) => void;
    const load = vi.fn(() => new Promise<{ default: Component }>(done => { resolve = done; }));
    const panel = lazyPanel('Fake', load);
    const first = panel.load();
    const second = panel.load();
    expect(first).toBe(second);
    expect(load).toHaveBeenCalledTimes(1);
    expect(panel.current()).toBeUndefined();
    resolve({ default: Fake });
    expect(await first).toBe(Fake);
    expect(await second).toBe(Fake);
    expect(panel.current()).toBe(Fake);
    expect(errorLog.record).not.toHaveBeenCalled();
  });
});
