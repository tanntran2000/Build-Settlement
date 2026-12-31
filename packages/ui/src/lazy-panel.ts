import type { Component } from 'svelte';
import { errorLog } from './error-log.js';

export type PanelLoader = {
  readonly name: string;
  load(): Promise<Component<any>>;
  current(): Component<any> | undefined;
};

export function lazyPanel(name: string, load: () => Promise<{ default: Component<any> }>): PanelLoader {
  let component: Component<any> | undefined;
  let pending: Promise<Component<any>> | undefined;
  return {
    name,
    current: () => component,
    load() {
      if (component) return Promise.resolve(component);
      if (!pending) {
        pending = load().then(module => {
          component = module.default;
          return component;
        }).catch(error => {
          pending = undefined;
          errorLog.record('RUNTIME', 'PANEL_LOAD_FAILED');
          throw error;
        });
      }
      return pending;
    },
  };
}

export function lazyText<T>(load: () => Promise<T>): () => Promise<T | undefined> {
  let pending: Promise<T | undefined> | undefined;
  return () => pending ??= load().catch(() => {
    pending = undefined;
    errorLog.record('RUNTIME', 'PANEL_LOAD_FAILED');
    return undefined;
  });
}
export const loadOutingText = lazyText(() => import('./outing-text.json').then(module => module.default));

export const MansionPanel = lazyPanel('MansionPanel', () => import('./MansionPanel.svelte'));
export const MarketPanel = lazyPanel('MarketPanel', () => import('./MarketPanel.svelte'));
export const WorkshopPanel = lazyPanel('WorkshopPanel', () => import('./WorkshopPanel.svelte'));
export const NpcSheet = lazyPanel('NpcSheet', () => import('./NpcSheet.svelte'));
export const EquipmentView = lazyPanel('EquipmentView', () => import('./EquipmentView.svelte'));
export const RolePicker = lazyPanel('RolePicker', () => import('./RolePicker.svelte'));
export const AcquisitionPanel = lazyPanel('AcquisitionPanel', () => import('./AcquisitionPanel.svelte'));
export const DrugStorePanel = lazyPanel('DrugStorePanel', () => import('./DrugStorePanel.svelte'));
export const NpcGiftPanel = lazyPanel('NpcGiftPanel', () => import('./NpcGiftPanel.svelte'));
export const SoloWeekReport = lazyPanel('SoloWeekReport', () => import('./SoloWeekReport.svelte'));
export const PostTeam = lazyPanel('PostTeam', () => import('./PostTeam.svelte'));
export const BarracksCard = lazyPanel('BarracksCard', () => import('./BarracksCard.svelte'));

export const LordPrints = lazyPanel('LordPrints', () => import('./LordPrints.svelte'));
export const SceneCard = lazyPanel('SceneCard', () => import('./SceneCard.svelte'));
export const OutingPanel = lazyPanel('OutingPanel', () => import('./OutingPanel.svelte'));
export const AcquaintanceCard = lazyPanel('AcquaintanceCard', () => import('./AcquaintanceCard.svelte'));
export const CharacterProfile = lazyPanel('CharacterProfile', () => import('./CharacterProfile.svelte'));
export const PotionPanel = lazyPanel('PotionPanel', () => import('./PotionPanel.svelte'));
