import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const read = path => readFileSync(new URL('../' + path, import.meta.url), 'utf8');
const data = JSON.parse(read('data/prompts.json'));
const tags = JSON.parse(read('data/tags.json'));
const html = read('index.html');
const api = vm.runInNewContext(
  html.slice(html.indexOf('function tagsFromHash('), html.indexOf('function applyTags(')) +
  '\n({tagsFromHash,matches})', {TAGS:tags, URLSearchParams, location:{hash:''}});

test('each example has localized tags in the catalog, gallery and detail page',()=>{
  assert.deepEqual(JSON.parse(html.match(/^const DATA = (.*);$/m)[1]),data);
  assert.deepEqual(JSON.parse(html.match(/^const TAGS = (.*);$/m)[1]),tags);
  for(const [k,v] of Object.entries(tags)){
    assert.match(k,/^[a-z-]+$/);
    assert.ok(['topic','technique'].includes(v.group));
    for(const lang of ['zh','en','ja','ko'])assert.ok(v[lang].trim());
  }
  for(const x of data){
    assert.ok(x.tags.length && x.tags.length<=5,x.id);
    assert.equal(x.tags.length,new Set(x.tags).size);
    const line=x.tags.map(k=>tags[k].en+' / '+tags[k].zh).join(' · ');
    assert.ok(read('prompts/'+x.category+'/'+x.id+'.md').split('\n').includes('- **Tags / 标签**: '+line),x.id);
  }
});

test('tag links intersect with version, category and multilingual text filters',()=>{
  const both=api.tagsFromHash('#tags=ads,camera,camera,bad,constructor');
  assert.deepEqual([...both],['ads','camera']);
  const ad=data.find(x=>x.id==='MV2-022');
  assert.ok(api.matches(ad,'',ad.category,ad.model_version,both));
  assert.ok(!api.matches(ad,'','dance','',both));
  assert.ok(!api.matches(ad,'','','Muse Video 1 (preview era)',both));
  for(const word of ['商业广告','advertising','広告','광고','mv2-022']){
    assert.ok(api.matches(ad,word,'','',both));
  }
  assert.ok(!api.matches(ad,'unrelated query','','',both));
  assert.ok(!api.matches(data.find(x=>x.id==='MV2-001'),'','','',both));
  assert.equal(data.filter(x=>api.matches(x,'','','')).length,data.length);
});
