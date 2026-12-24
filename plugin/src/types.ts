import type { ReceiveOptions } from './core/receive';

export interface PanelOptions extends ReceiveOptions {
  language: 'auto' | 'ko' | 'en';
}
