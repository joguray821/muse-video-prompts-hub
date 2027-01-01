// Run with node --test. No network access or real clipboard is needed.
import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import vm from 'node:vm';

const html = readFileSync(new URL('../index.html', import.meta.url), 'utf8');
const script = html.split('<script>')[1].split('</script>')[0];
const item = {id:'MV2-048', title_zh:'灰模', text:'do not send this', category:'dance', category_zh:'舞蹈'};

function setup() {
  const events = [];
  const window = {goatcounter:{count: e => events.push(e)}};
  const navigator = {clipboard:{writeText:async text => assert.equal(text, item.text)}};
  const cat = {value:''};
  const api = vm.runInNewContext(
    script.slice(script.indexOf('const pendingEvents='), script.indexOf('function render()')) +
    '\n({copyPrompt,countPlays,selectCategory,flushEvents})',
    {window, navigator, cat, DATA:[item], render(){}, T:()=>({copied:'OK'}),
     notices:{en:['failed']}, LANG:'en', setTimeout(){}});
  return {events,window,navigator,cat,...api};
}

test('only a completed clipboard write counts, with no prompt or clipboard content',async()=>{
  const x=setup(), card={classList:{add(){}}}, button={};
  x.navigator.clipboard.writeText=async()=>{throw Error('denied')};
  await x.copyPrompt(item,card,button);
  assert.equal(button.textContent,'failed');
  assert.equal(x.events.length,0);
  let finish;
  x.navigator.clipboard.writeText=()=>new Promise(resolve=>{finish=resolve});
  const fresh={};
  const writing=x.copyPrompt(item,card,fresh);
  assert.equal(x.events.length,0);
  finish();
  await writing;
  await x.copyPrompt(item,card,fresh);
  assert.equal(x.events.length,1);
  assert.equal(x.events[0].path,'copy-MV2-048');
  assert.equal(x.events[0].event,true);
  assert.equal(x.events[0].no_session,true);
  assert.ok(!JSON.stringify(x.events).includes(item.text));
});

test('count playing, not load, buffer, pause/resume or detached media',()=>{
  const x=setup(), video=new EventTarget();
  video.isConnected=true;
  x.countPlays(video,item);
  const fire=name=>video.dispatchEvent(new Event(name));
  fire('play'); fire('error');
  assert.equal(x.events.length,0);
  for(const type of ['playing','waiting','playing','pause','playing'])fire(type);
  assert.deepEqual(x.events.map(e=>e.path),['play-MV2-048']);
  fire('ended'); fire('playing');
  assert.equal(x.events.length,2);
  fire('ended'); video.isConnected=false; fire('playing');
  assert.equal(x.events.length,2);
});

test('only a specific category counts and a delayed client receives it once',()=>{
  const x=setup(), observer=x.window.goatcounter;
  delete x.window.goatcounter;
  x.selectCategory();
  x.cat.value=item.category;
  x.selectCategory();
  assert.equal(x.events.length,0);
  x.window.goatcounter=observer;
  x.flushEvents(); x.flushEvents();
  assert.deepEqual(x.events.map(e=>e.path),['category-dance']);
});

test('a blocked client cannot break successful copy feedback',async()=>{
  const x=setup(), button={};
  x.window.goatcounter.count=()=>{throw Error('blocked')};
  await x.copyPrompt(item,{},button);
  assert.equal(button.textContent,'OK');
});
