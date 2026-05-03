/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface UserProfile {
  uid: string;
  name: string;
  email: string;
  phone?: string;
  createdAt: string;
  lastTest?: string;
}

export interface AnamnesisData {
  ageRange: string;
  visionDiff: 'longe' | 'perto' | 'ambos';
  headaches: 'nunca' | 'as-vezes' | 'frequente';
  eyeBurn: boolean;
  screenTime: string;
  wearsGlasses: boolean;
  glassesImprove?: 'muito' | 'pouco' | 'não';
  nightBlur: boolean;
  familyHistory: boolean;
  needsAwayText: boolean;
}

export interface AcuityResult {
  od: string;
  oe: string;
  binocular: string;
  distance: number; // in meters
}

export interface RefractionResult {
  od: {
    sph: number;
    cyl: number;
    axis: number;
  };
  oe: {
    sph: number;
    cyl: number;
    axis: number;
  };
  add?: number;
}

export interface TestResult {
  id: string;
  userId: string;
  timestamp: string;
  anamnesis: AnamnesisData;
  acuity: AcuityResult;
  refraction: RefractionResult;
  reliability: number;
  condition: string;
  reportUrl?: string;
}
