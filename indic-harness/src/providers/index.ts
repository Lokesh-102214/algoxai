/**
 * Provider factory shared by the CLI and the eval runner.
 *
 * Selection order:
 * 1. HARNESS_PROVIDER (or an explicit override) if set to sarvam | openai | mock.
 * 2. auto: Sarvam key -> Sarvam; OpenAI key or a custom OPENAI_BASE_URL -> OpenAI-compatible; else mock.
 *
 * The OpenAI-compatible path works without an API key, so local servers
 * like Ollama (http://localhost:11434/v1) need no signup.
 */

import { HarnessConfig, ProviderChoice } from '../config';
import { ModelProvider } from '../types';
import { SarvamProvider } from './sarvam';
import { OpenAICompatibleProvider } from './openai-compatible';
import { MockProvider } from './mock';

export { SarvamProvider, OpenAICompatibleProvider, MockProvider };

export interface ProviderSelection {
  provider: ModelProvider;
  model: string;
  kind: Exclude<ProviderChoice, 'auto'>;
  /** Set when the requested provider could not be used */
  warning?: string;
}

const DEFAULT_OPENAI_URL = 'https://api.openai.com/v1';

export function hasCustomOpenAIEndpoint(config: HarnessConfig): boolean {
  return config.openaiBaseUrl.replace(/\/+$/, '') !== DEFAULT_OPENAI_URL;
}

function resolveKind(config: HarnessConfig, override?: string): Exclude<ProviderChoice, 'auto'> {
  const choice = (override || config.defaultProvider || 'auto').toLowerCase();
  if (choice === 'sarvam' || choice === 'openai' || choice === 'mock') return choice;
  if (config.sarvamApiKey) return 'sarvam';
  if (config.openaiApiKey || hasCustomOpenAIEndpoint(config)) return 'openai';
  return 'mock';
}

export function createProvider(config: HarnessConfig, override?: string): ProviderSelection {
  const kind = resolveKind(config, override);

  if (kind === 'sarvam') {
    if (!config.sarvamApiKey) {
      return {
        provider: new MockProvider(),
        model: 'mock-sarvam-30b',
        kind: 'mock',
        warning: 'SARVAM_API_KEY is not set, falling back to the offline mock provider.',
      };
    }
    return {
      provider: new SarvamProvider({
        apiKey: config.sarvamApiKey,
        baseUrl: config.sarvamBaseUrl,
        defaultModel: config.sarvamModel,
      }),
      model: config.sarvamModel,
      kind,
    };
  }

  if (kind === 'openai') {
    let warning: string | undefined;
    if (!config.openaiApiKey && !hasCustomOpenAIEndpoint(config)) {
      warning = 'OPENAI_API_KEY is not set and OPENAI_BASE_URL points to api.openai.com; requests will likely fail. For a free local model set OPENAI_BASE_URL=http://localhost:11434/v1.';
    }
    return {
      provider: new OpenAICompatibleProvider({
        apiKey: config.openaiApiKey,
        baseUrl: config.openaiBaseUrl,
        defaultModel: config.openaiModel,
      }),
      model: config.openaiModel,
      kind,
      warning,
    };
  }

  return { provider: new MockProvider(), model: 'mock-sarvam-30b', kind: 'mock' };
}
