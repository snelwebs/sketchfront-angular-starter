import { InjectionToken } from '@angular/core';
import type { View } from '../shared/types';

/** Reads the View of an address from snapshot/ (provided on the server only: app.config.server.ts). */
export const VIEW_LOADER = new InjectionToken<(address: string) => View>('VIEW_LOADER');
