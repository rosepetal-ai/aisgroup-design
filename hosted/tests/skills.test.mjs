import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { after, before, test } from 'node:test';
import { Client, StreamableHTTPClientTransport } from '@modelcontextprotocol/client';
import { SkillsClient } from '@modelcontextprotocol/client/ext/skills';
import { start } from '../server.mjs';
import { allowedDownload } from '../download-policy.mjs';
import { loadSkillCatalog } from '../skills.mjs';

const client = new Client({ name: 'skills-test', version: '1' }, { enforceStrictCapabilities: true });
const catalog = new SkillsClient(client);
let server;

before(async () => {
  server = await start({ port: 0, host: '127.0.0.1', ratePerMinute: 2000 });
  await client.connect(new StreamableHTTPClientTransport(new URL('/mcp', server.url)));
});

after(async () => {
  await client.close();
  await server?.close();
});

test('discovery covers the canonical plugin skills, with no aliases or notification stream', async () => {
  assert.ok(catalog.supported && catalog.directoryRead);
  assert.equal(client.getServerCapabilities().resources.listChanged, false);
  const { skills } = await catalog.list();
  const plugin = new URL('../../plugin/skills/', import.meta.url);
  const names = fs.readdirSync(plugin).filter(name => fs.existsSync(new URL(name + '/SKILL.md', plugin)));
  assert.deepEqual(skills.map(s => s.frontmatter.name).sort(), names.sort());
  assert.deepEqual((await client.listResources()).resources.map(r => r.uri).sort(), skills.map(s => s.uri).sort());
});

test('all skill files verify and relative links stay inside the same manifest', async t => {
  const { skills } = await catalog.list();
  let count = 0;
  for (const skill of skills) {
    const uris = new Set(skill.resources.map(r => r.uri));
    for (const { uri } of skill.resources) {
      assert.ok(uri.endsWith('.md') && allowedDownload(uri), uri);
      const file = await catalog.read(skill, uri);
      assert.ok(file.verified, uri);
      for (const [, ref] of file.text.matchAll(/\]\(([^)#\s|]+)(?:#[^)]*)?\)/g)) {
        if (ref.startsWith('https://') || ref.startsWith('http://') || ref.startsWith('mailto:')) continue;
        assert.ok(uris.has(new URL(ref, uri).href), `${uri} links outside its manifest: ${ref}`);
      }
      count++;
    }
  }
  t.diagnostic(`Verified ${count} files in ${skills.length} skills`);
});

test('a walkthrough brief can load its workflow, shared writing rules and directory on demand', async () => {
  const { skill } = await catalog.get('skill://ais-group-design/brand-video/SKILL.md');
  const entry = await catalog.read(skill);
  assert.match(entry.body, /local AIS Group Design plugin/);
  const workflow = await catalog.read(skill, 'references/workflow.md');
  assert.match(workflow.text, /## Walkthroughs/);
  const rules = await catalog.read(skill, 'references/related/communications/references/writing-essentials.md');
  assert.match(rules.text, /Writing essentials/);
  const { resources } = await catalog.readDirectory(new URL('references', skill.uri).href);
  assert.ok(resources.some(r => r.uri === workflow.uri));
});

test('resource reads cannot retrieve files outside the published catalogue', async () => {
  for (const uri of [
    'skill://ais-group-design/writing/SKILL.md',
    'skill://ais-group-design/brand-video/references/unknown.md',
    'skill://ais-group-design/brand-video/%2e%2e/%2e%2e/catalogue.json',
    'skill://ais-group-design/live-animation/scripts/safe.sh',
    'file:///etc/passwd',
  ]) {
    await assert.rejects(client.readResource({ uri }), /Resource not found/);
  }
});

test('a moved reference resolves to its owner and a missing owner stops the build', async t => {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'ais-skills-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  const root = path.join(dir, 'skills');
  fs.mkdirSync(path.join(root, 'sample'), { recursive: true });
  fs.mkdirSync(path.join(root, '_shared'));
  fs.writeFileSync(path.join(root, 'aliases.json'), JSON.stringify({ 'sample/old.md': '_shared/current.md' }));
  fs.writeFileSync(path.join(root, 'sample/SKILL.md'), '---\nname: sample\ndescription: Check moved rules.\n---\n# Sample\n[Rule](old.md#section)');
  fs.writeFileSync(path.join(root, 'sample/old.md'), 'Moved');
  await assert.rejects(loadSkillCatalog(dir), /Missing skill reference in sample\/SKILL.md: old.md/);

  fs.writeFileSync(path.join(root, '_shared/current.md'), '# Section');
  const { entries } = await loadSkillCatalog(dir);
  assert.deepEqual(entries[0].resources.map(r => r.uri).sort(), [
    'skill://ais-group-design/sample/SKILL.md',
    'skill://ais-group-design/sample/references/related/_shared/current.md',
  ]);
});
