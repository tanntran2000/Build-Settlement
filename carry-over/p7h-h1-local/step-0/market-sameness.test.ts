import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';
import { createHash } from 'node:crypto';
import { expect, it } from 'vitest';
import { generateNpc, SOCIETY_RULESET, type AcquisitionSource } from '@haven/core';

it('compares the exact serialized bytes of 600 stock offers and 100 lots over 50 seeds', () => {
  const folder = process.env.P7H_PACKET;
  if (!folder) throw Error('Set P7H_PACKET to the evidence folder.');
  const offers: unknown[] = [], lots: unknown[] = [];
  for (let seed = 0; seed < 50; seed++) for (const source of ['guild', 'auction-house', 'slave-market'] as AcquisitionSource[]) {
    for (let slot = 0; slot < 4; slot++) offers.push({seed, week: 1, source, slot, value: generateNpc(seed, 1, source, slot)});
    if (source !== 'guild') lots.push({seed, week: 1, source, slot: 'lot', value: generateNpc(seed, 1, source, 'lot')});
  }
  expect(offers).toHaveLength(600); expect(lots).toHaveLength(100);
  const bytes = Buffer.from(JSON.stringify({offers, lots}) + '\n', 'utf8');
  const variant = SOCIETY_RULESET === 'tile-society-22' ? 'trial' : 'main';
  writeFileSync(join(folder, `market-${variant}.json`), bytes);
  const other = join(folder, variant === 'main' ? 'market-trial.json' : 'market-main.json');
  if (existsSync(other)) {
    expect(bytes.equals(readFileSync(other))).toBe(true);
    writeFileSync(join(folder, 'market-comparison.json'), JSON.stringify({seeds: 50, week: 1,
      stockOffers: 600, auctionLots: 100, exactBytesEqual: true, bytes: bytes.length,
      sha256: createHash('sha256').update(bytes).digest('hex'),
      scope: 'Partial H1.1 generator trial against exact main base; not proof of unimplemented commands or weeks.'}, null, 2) + '\n');
  }
});
