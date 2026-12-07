#!/usr/bin/env node
/**
 * Copy marketplace markdown from docs/ into docs/site/_content/.
 * Run after editing USER_GUIDE_EN.md, USER_GUIDE.md, PRIVACY_POLICY.md, or TERMS_OF_SERVICE.md.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.dirname(fileURLToPath(import.meta.url));
const docsDir = path.join(root, '..');
const siteContent = path.join(root, '_content');

function stripTitle(md) {
  return md.replace(/^# [^\n]+\n\n/, '');
}

function patchHelpEn(md) {
  return (
    stripTitle(md).replace(/\(PRIVACY_POLICY\.md\)/g, '(../privacy/)') +
    '\n- [Інструкція українською](../help-uk/)\n'
  );
}

function patchHelpUk(md) {
  return (
    stripTitle(md) +
    '\n---\n\n## Пов’язані документи\n\n- [Privacy Policy](../privacy/)\n- [Terms of Service](../terms/)\n- [User guide (EN)](../help/)\n'
  );
}

function patchPrivacy(md) {
  return stripTitle(md);
}

function patchTerms(md) {
  return stripTitle(md).replace(/\(PRIVACY_POLICY\.md\)/g, '(../privacy/)');
}

fs.mkdirSync(siteContent, { recursive: true });

const pairs = [
  ['USER_GUIDE_EN.md', 'help_body.md', patchHelpEn],
  ['USER_GUIDE.md', 'help_uk_body.md', patchHelpUk],
  ['PRIVACY_POLICY.md', 'privacy_body.md', patchPrivacy],
  ['TERMS_OF_SERVICE.md', 'terms_body.md', patchTerms],
];

for (const [src, dest, patch] of pairs) {
  const raw = fs.readFileSync(path.join(docsDir, src), 'utf8');
  fs.writeFileSync(path.join(siteContent, dest), patch(raw));
  console.log(`updated _content/${dest} from ${src}`);
}
