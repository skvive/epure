import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
const root=new URL('../',import.meta.url);
const faqs=JSON.parse(await readFile(new URL('content/post-faq-v1.json',root),'utf8'));
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('"','&quot;');
test('each editorial has unique, visible source-based answers',async()=>{
 const questions=new Set();
 for(const [path,entries] of Object.entries(faqs)){
  const html=await readFile(new URL(path,root),'utf8');
  assert.ok(html.includes('id="post-faq"'),path);
  assert.ok(html.includes('href="/assets/post-faq.css?v=1"'),path);
  assert.ok(entries.length>=2,path);
  for(const [q,a] of entries){
   assert.ok(!questions.has(q),q);questions.add(q);
   assert.ok(html.includes('<h3>'+esc(q)+'</h3>'),path);
   assert.ok(html.includes('<p>'+esc(a)+'</p>'),path);
  }
 }
});
