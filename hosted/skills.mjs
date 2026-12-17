// The guide already snapshots the public Markdown, including the plugin's
// production workflows. Package each skill so a client can load it in isolation.
import fs from 'node:fs';
import path, { posix } from 'node:path';
import { SkillsExtension, memorySkillFiles } from '@modelcontextprotocol/server/ext/skills';
import { allowedDownload } from './download-policy.mjs';

const GUIDE = 'https://design.aisgroup.ai';
const PLUGIN = 'https://github.com/rosepetal-ai/aisgroup-design/blob/main/plugin';
const HOSTED_NOTE = 'Use this read-only guidance for planning and review. Studio tools, plugin scripts and rendering require the local AIS Group Design plugin. If it is unavailable, explain which production steps remain.';
const MARKDOWN_LINK = /(!?\[[^\]\n]*\])\(([^)#\s|]+)(#[^)]*)?\)/g;

function publicMarkdown(root, aliases) {
  const sources = new Map();
  for (const entry of fs.readdirSync(root, { recursive: true, withFileTypes: true })) {
    if (!entry.isFile() || !entry.name.endsWith('.md')) continue;
    const absolute = path.join(entry.parentPath, entry.name);
    const file = path.relative(root, absolute).split(path.sep).join('/');
    if (file.split('/').some(part => part.startsWith('.')) || Object.hasOwn(aliases, file) || !allowedDownload(file)) continue;
    sources.set(file, fs.readFileSync(absolute, 'utf8'));
  }
  return sources;
}

// Each client verifies files against a single skill manifest. Keep the skill's
// own paths, and bring linked shared pages into its directory exactly once.
function packageSkill(name, sources, aliases, files) {
  const prefix = name + '/';
  const pending = new Set([...sources.keys()].filter(file => file.startsWith(prefix)));
  const destination = file => file.startsWith(prefix) ? file : prefix + 'references/related/' + file;

  for (const file of pending) {
    const output = destination(file);
    const text = sources.get(file).replace(MARKDOWN_LINK, (original, label, link, fragment = '') => {
      const to = url => `${label}(${url}${fragment})`;
      if (!allowedDownload(link)) return label.replace(/^!?\[|\]$/g, '');
      if (/^[a-z]+:/i.test(link)) return original;
      if (link.startsWith('/')) return to(GUIDE + link);

      const raw = posix.join(posix.dirname(file), link);
      const target = Object.hasOwn(aliases, raw) ? aliases[raw] : raw;
      if (target.startsWith('../brand/')) return to(GUIDE + target.slice('../brand'.length));
      if (target.startsWith('../') || !target.endsWith('.md')) {
        return to(PLUGIN + '/' + posix.join('skills', target));
      }
      if (!sources.has(target)) throw new Error(`Missing skill reference in ${file}: ${link}`);
      // A second SKILL.md would register a nested skill in the SDK.
      if (target.endsWith('/SKILL.md') && !target.startsWith(prefix)) return to(GUIDE + '/skills/' + target);
      pending.add(target);
      return to(posix.relative(posix.dirname(output), destination(target)));
    });
    files[output] = file === prefix + 'SKILL.md' ? text.replace(/^# .+$/m, `$&\n\n${HOSTED_NOTE}`) : text;
  }
}

export async function loadSkillCatalog(dataDir) {
  const root = path.join(dataDir, 'skills');
  const aliases = JSON.parse(fs.readFileSync(path.join(root, 'aliases.json'), 'utf8'));
  const sources = publicMarkdown(root, aliases);
  const files = Object.create(null);
  for (const file of sources.keys()) {
    if (/^[a-z0-9-]+\/SKILL\.md$/.test(file)) packageSkill(posix.dirname(file), sources, aliases, files);
  }
  return SkillsExtension.load(memorySkillFiles(files), {
    prefix: 'ais-group-design',
    strict: true,
    pageSize: 8,
  });
}
