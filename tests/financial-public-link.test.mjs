import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const read=p=>readFileSync(new URL('../'+p, import.meta.url),'utf8');
const markup=read('src/landing/premiumMarkup.ts'), immersive=read('src/landing/V37Immersive.tsx');
const url='https://patroai-fintech-demonstracao.danielgraebin.chatgpt.site/?v=R07';
test('public financial link uses isolated HTTPS demo with secure new-tab relation',()=>{for(const s of [markup,immersive]){const links=[...s.matchAll(/<a\b[^>]+href="([^"]+)"[^>]*>/g)].filter(x=>x[1]===url);assert.ok(links.length);for(const link of links){assert.match(link[0],/target="_blank"/);assert.match(link[0],/rel="noopener noreferrer"/);assert.doesNotMatch(link[0],/data-private-entry/);}}});
test('Financial link appears in navigation and hero; private access is unchanged',()=>{assert.ok(markup.indexOf(url)>markup.indexOf('id="navLinks"'));assert.match(markup,/Conhecer Financial Intelligence/);assert.match(markup,/id="publicSalesLandingSlot"/);assert.match(immersive,/onClick=\{enterPrivateAccess\}/);assert.match(immersive,/Financial Intelligence/);});
