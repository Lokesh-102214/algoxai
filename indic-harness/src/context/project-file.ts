/**
 * Project Instructions File Discovery (Day 4)
 * Loads MANAS.md, BHARAT.md, and AGENTS.md (the cross-tool standard) from the workspace root.
 * When multiple exist they are merged: MANAS.md / BHARAT.md first, then AGENTS.md.
 * CLAUDE.md is read only as a fallback when none are present.
 */

import * as fs from 'fs';
import * as path from 'path';

export interface ProjectFileResult {
  found: boolean;
  /** Display name, e.g. "MANAS.md + AGENTS.md" */
  filename?: string;
  /** Every file that was loaded, in merge order */
  filenames?: string[];
  /** Path of the first loaded file */
  filePath?: string;
  content?: string;
}

const PRIMARY_FILENAMES = ['MANAS.md', 'BHARAT.md', 'AGENTS.md'];
const FALLBACK_FILENAMES = ['CLAUDE.md'];
const MAX_LINES_PER_FILE = 250;

function readCapped(filePath: string): string | null {
  try {
    if (!fs.existsSync(filePath) || !fs.statSync(filePath).isFile()) return null;
    const lines = fs.readFileSync(filePath, 'utf-8').split(/\r?\n/);
    return lines.slice(0, MAX_LINES_PER_FILE).join('\n').trim();
  } catch {
    return null;
  }
}

/**
 * Searches the workspace root for project instruction files.
 */
export function loadProjectInstructions(workspaceRoot: string): ProjectFileResult {
  const collect = (names: string[]) =>
    names
      .map((name) => ({ name, filePath: path.join(workspaceRoot, name), content: readCapped(path.join(workspaceRoot, name)) }))
      .filter((f): f is { name: string; filePath: string; content: string } => Boolean(f.content));

  let loaded = collect(PRIMARY_FILENAMES);
  if (loaded.length === 0) loaded = collect(FALLBACK_FILENAMES);
  if (loaded.length === 0) return { found: false };

  const content =
    loaded.length === 1
      ? loaded[0].content
      : loaded.map((f) => `<!-- from ${f.name} -->\n${f.content}`).join('\n\n');

  return {
    found: true,
    filename: loaded.map((f) => f.name).join(' + '),
    filenames: loaded.map((f) => f.name),
    filePath: loaded[0].filePath,
    content,
  };
}

/**
 * Generates an initial MANAS.md template for an Indic-first development workflow.
 */
export function scaffoldManasMd(workspaceRoot: string): string {
  const template = `# MANAS.md - Project Agent Guidelines

## 🇮🇳 Project Overview
This project uses ManasCode, a Hinglish-first coding agent.
Engineers interact in conversational developer Hinglish, Hindi or English; code identifiers, types, and git commits must remain standard English.
(Cross-tool rules can also live in AGENTS.md; ManasCode reads both files.)

## 🛠️ Build & Test Commands
- **Test:** \`npm test\`
- **Typecheck:** \`npm run typecheck\`
- **Build:** \`npm run build\`

## 🔒 Code Standards & Invariants
1. Do not mutate state in-place.
2. Keep edits localized and minimal.
3. Always verify changes by running unit tests.
`;

  const targetPath = path.join(workspaceRoot, 'MANAS.md');
  if (!fs.existsSync(targetPath)) {
    fs.writeFileSync(targetPath, template, 'utf-8');
  }
  return targetPath;
}

/** Backward compatibility alias */
export const scaffoldBharatMd = scaffoldManasMd;
