/**
 * Indic Coding Harness - Configuration Manager
 */

import * as fs from 'fs';
import * as path from 'path';
import { LanguageMode } from './types';

export type ProviderChoice = 'sarvam' | 'openai' | 'mock' | 'auto';

/** Language for code comments: always English (default) or the user's language. */
export type CodeCommentLanguage = 'english' | 'user';

export interface HarnessConfig {
  sarvamApiKey?: string;
  sarvamBaseUrl: string;
  sarvamModel: string;
  openaiApiKey?: string;
  openaiBaseUrl: string;
  openaiModel: string;
  defaultProvider: ProviderChoice;
  workspaceRoot: string;
  maxSteps: number;
  verbose: boolean;
  language: LanguageMode;
  codeCommentLanguage: CodeCommentLanguage;
}

const LANGUAGE_VALUES: LanguageMode[] = ['hinglish', 'english', 'hindi', 'devanagari', 'auto'];
const PROVIDER_VALUES: ProviderChoice[] = ['sarvam', 'openai', 'mock', 'auto'];

/**
 * Loads .env file if present in workspace root or current directory
 */
export function loadEnvFiles(startDir: string = process.cwd()): void {
  const possiblePaths = [
    path.join(startDir, '.env'),
    path.join(startDir, '..', '.env'),
  ];

  for (const envPath of possiblePaths) {
    if (fs.existsSync(envPath)) {
      try {
        const content = fs.readFileSync(envPath, 'utf8');
        for (const line of content.split('\n')) {
          const trimmed = line.trim();
          if (!trimmed || trimmed.startsWith('#')) continue;
          const eqIdx = trimmed.indexOf('=');
          if (eqIdx > 0) {
            const key = trimmed.slice(0, eqIdx).trim();
            let val = trimmed.slice(eqIdx + 1).trim();
            if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
              val = val.slice(1, -1);
            }
            if (!process.env[key]) {
              process.env[key] = val;
            }
          }
        }
      } catch {
        // Ignore file read error
      }
    }
  }
}

function pick<T extends string>(value: string | undefined, allowed: T[], fallback: T): T {
  const v = (value || '').trim().toLowerCase() as T;
  return allowed.includes(v) ? v : fallback;
}

export function getConfig(): HarnessConfig {
  loadEnvFiles();

  return {
    sarvamApiKey: process.env.SARVAM_API_KEY || process.env.SARVAM_SUBSCRIPTION_KEY || '',
    sarvamBaseUrl: process.env.SARVAM_BASE_URL || 'https://api.sarvam.ai/v1',
    sarvamModel: process.env.SARVAM_MODEL || 'sarvam-30b',
    openaiApiKey: process.env.OPENAI_API_KEY || '',
    openaiBaseUrl: process.env.OPENAI_BASE_URL || 'https://api.openai.com/v1',
    openaiModel: process.env.OPENAI_MODEL || 'qwen-2.5-coder-32b',
    defaultProvider: pick(process.env.HARNESS_PROVIDER, PROVIDER_VALUES, 'auto'),
    workspaceRoot: process.env.HARNESS_WORKSPACE || process.cwd(),
    maxSteps: Number(process.env.HARNESS_MAX_STEPS) || 25,
    verbose: process.env.HARNESS_VERBOSE === 'true',
    language: pick(process.env.HARNESS_LANG, LANGUAGE_VALUES, 'auto'),
    codeCommentLanguage: pick<CodeCommentLanguage>(process.env.HARNESS_CODE_COMMENTS, ['english', 'user'], 'english'),
  };
}
