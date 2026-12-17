import { describe, it, expect } from 'vitest';
import { HarnessConfig } from '../src/config';
import { createProvider } from '../src/providers';
import { buildSystemPrompt } from '../src/agent/prompt';
import { AgentLoop } from '../src/agent/loop';
import { MockProvider } from '../src/providers/mock';
import * as os from 'os';

function baseConfig(overrides: Partial<HarnessConfig> = {}): HarnessConfig {
  return {
    sarvamApiKey: '',
    sarvamBaseUrl: 'https://api.sarvam.ai/v1',
    sarvamModel: 'sarvam-30b',
    openaiApiKey: '',
    openaiBaseUrl: 'https://api.openai.com/v1',
    openaiModel: 'qwen-2.5-coder-32b',
    defaultProvider: 'auto',
    workspaceRoot: os.tmpdir(),
    maxSteps: 10,
    verbose: false,
    language: 'auto',
    codeCommentLanguage: 'english',
    ...overrides,
  };
}

describe('Provider factory', () => {
  it('falls back to mock when no keys or custom endpoint are set', () => {
    expect(createProvider(baseConfig()).kind).toBe('mock');
  });

  it('prefers Sarvam when its key is set', () => {
    const sel = createProvider(baseConfig({ sarvamApiKey: 'k', openaiApiKey: 'o' }));
    expect(sel.kind).toBe('sarvam');
    expect(sel.model).toBe('sarvam-30b');
  });

  it('selects a keyless local OpenAI-compatible endpoint (Ollama) in auto mode', () => {
    const sel = createProvider(baseConfig({ openaiBaseUrl: 'http://localhost:11434/v1', openaiModel: 'qwen2.5-coder:7b' }));
    expect(sel.kind).toBe('openai');
    expect(sel.model).toBe('qwen2.5-coder:7b');
    expect(sel.warning).toBeUndefined();
  });

  it('honours HARNESS_PROVIDER over auto-detection', () => {
    expect(createProvider(baseConfig({ sarvamApiKey: 'k', defaultProvider: 'mock' })).kind).toBe('mock');
    expect(createProvider(baseConfig({ sarvamApiKey: 'k' }), 'openai').kind).toBe('openai');
  });

  it('warns and uses mock when sarvam is requested without a key', () => {
    const sel = createProvider(baseConfig({ defaultProvider: 'sarvam' }));
    expect(sel.kind).toBe('mock');
    expect(sel.warning).toMatch(/SARVAM_API_KEY/);
  });
});

describe('Prompt language rules', () => {
  it('keeps code comments in English by default', () => {
    const p = buildSystemPrompt({ workspaceRoot: '/w', language: 'hinglish' });
    expect(p).toContain('Code comments, identifiers, and commit messages are always written in English');
    expect(p).not.toContain('Claude Code');
  });

  it("allows comments in the user's language when configured", () => {
    const p = buildSystemPrompt({ workspaceRoot: '/w', language: 'devanagari', codeCommentLanguage: 'user' });
    expect(p).toContain("code comments may be written in the user's language (Hindi, Devanagari script)");
  });
});

describe('Language preference', () => {
  it('keeps an explicit /lang choice instead of re-detecting on the next prompt', async () => {
    const provider = new MockProvider();
    const loop = new AgentLoop({
      provider,
      model: 'mock',
      workspaceRoot: os.tmpdir(),
      maxSteps: 2,
      verbose: false,
      language: 'auto',
      enableCompaction: false,
    });
    loop.setActiveLanguage('english');
    await loop.run('bhai ye function theek kardo yaar, error aa raha hai');
    expect(loop.getActiveLanguage()).toBe('english');
  });
});
