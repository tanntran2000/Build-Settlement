import type { DifficultyId } from '@haven/core';
import type { CharacterLifeCommandResult } from '../../character-life-command.js';

export type PropertyId = 'P1' | 'P2' | 'P3' | 'P4' | 'P5' | 'P6';
export interface GuardRun { seed: number; difficulty: DifficultyId; weeks: number; preparedPosts?: boolean; preparedCamp?:boolean }
export interface GuardFailure { property: PropertyId; step: number; message: string }
export interface NtrTierDiagnostic {
  targetWeek: number; observedThroughWeek: number; reached: { curious: number; willing: number; corrupted: number };
}
export interface GuardResult {
  preparedCamp?:boolean;
  preparedPosts?: boolean;
  commands: unknown[];
  hashes: string[];
  coverage: Record<string, { tried: number; accepted: number }>;
  weeksPlayed: number;
  fallen: boolean;
  failure: GuardFailure | null;
  reloadAt?: number;
  ntrTiers?: NtrTierDiagnostic;
}
export interface ReplayFile extends GuardRun {
  version: 1 | 2;
  commands: unknown[];
  failingStep: number;
  property: PropertyId;
  message: string;
  saveHashBefore: string;
  reloadAt?: number;
  hashes?: string[];
  reference?: { commands: unknown[]; hashes: string[]; reloadAt?: number };
}
export type Execute = (session: unknown, raw: unknown) => CharacterLifeCommandResult;
