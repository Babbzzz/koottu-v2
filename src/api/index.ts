import { mockApi } from './mock';
import type { KoottuApi } from './port';
// Phase 1 adds the http adapter; the choice stays in one line.
export const api: KoottuApi = mockApi;
export * from './types';
