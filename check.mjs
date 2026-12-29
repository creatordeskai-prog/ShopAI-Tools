import fs from 'node:fs';
import assert from 'node:assert/strict';
import {execFileSync} from 'node:child_process';
const tools=JSON.parse(fs.readFileSync('tools.json','utf8'));
const target='https://madebuyable.com/ai-tools-for-online-stores/';
const categories=['product-listings','product-photos','customer-support','email-and-sms','ads-and-social','seo-and-ai-search','pricing-and-inventory','analytics'];
const guides=['best-ai-tools-for-shopify-stores','best-ai-tools-for-etsy-sellers','best-ai-tools-for-woocommerce-stores','best-ai-tools-for-amazon-sellers','best-ai-tools-for-small-store-marketing'];
const comparisons=['shopify-magic-vs-jasper','klaviyo-vs-omnisend','gorgias-vs-tidio','photoroom-vs-pixelcut','semrush-vs-ahrefs'];
const expected=['/','/guides/','/compare/','/submit/',...categories.map(x=>'/categories/'+x+'/'),...tools.map(x=>'/tools/'+x.slug+'/'),...guides.map(x=>'/guides/'+x+'/'),...comparisons.map(x=>'/compare/'+x+'/')];
assert.equal(new Set(expected).size,72);
execFileSync('node',['build.mjs'],{stdio:'inherit'});
const pages=[]; function walk(dir){for(const e of fs.readdirSync(dir,{withFileTypes:true})){const p=dir+'/'+e.name;if(e.isDirectory())walk(p);else if(e.name==='index.html')pages.push(p)}}walk('dist');
assert.deepEqual(pages.map(p=>'/'+p.slice(5).replace(/index\.html$/,'')).sort(),expected.sort());
for(const p of pages){const h=fs.readFileSync(p,'utf8');assert.ok(h.includes('http-equiv="refresh" content="0; url='+target+'"'),p);assert.ok(h.includes('rel="canonical" href="'+target+'"'),p);assert.ok(h.includes('<a href="'+target+'"'),p);assert.ok(!/<script|<form|buy\.stripe\.com|googletagmanager/i.test(h),p)}
assert.ok(!fs.existsSync('dist/sitemap.xml'));
assert.ok(fs.readFileSync('dist/llms.txt','utf8').includes(target));
assert.ok(!fs.readFileSync('dist/robots.txt','utf8').includes('Sitemap:'));
console.log('Checks passed: '+pages.length+' exact legacy HTML routes, immediate redirects, canonical and fallback links; no forms or tracking in redirects.');
