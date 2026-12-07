import test from 'node:test';
import assert from 'node:assert/strict';
import {readFile} from 'node:fs/promises';
import {createChatHandler} from '../server/chat.mjs';
import {routeMeta} from '../src/route-meta.mjs';
const resume=await readFile(new URL('../public/resume.md',import.meta.url),'utf8');
const handler=createChatHandler(resume);
const env={GROQ_API_KEY:'test-only'};
const req=(messages,origin='https://cirilarockiaraj.github.io')=>new Request('https://example.com/api/chat',{method:'POST',headers:{Origin:origin,'Content-Type':'application/json'},body:JSON.stringify({messages})});
test('resume markdown is the actual system prompt and response streams',async()=>{
  const r=await handler(req([{role:'user',content:'What projects?'}]),env,async(url,opts)=>{const body=JSON.parse(opts.body);assert.equal(url,'https://api.groq.com/openai/v1/chat/completions');assert.equal(opts.headers.Authorization,'Bearer test-only');assert.equal(body.model,'openai/gpt-oss-20b');assert.equal(body.max_completion_tokens,2048);assert.ok(body.messages[0].content.includes(resume));assert.equal(body.stream,true);return new Response('data: [DONE]\n\n');});
  assert.equal(r.status,200);assert.equal(await r.text(),'data: [DONE]\n\n');
});
test('missing credentials',async()=>assert.equal((await handler(req([{role:'user',content:'Hi'}]),{})).status,503));
test('invalid role rejected',async()=>assert.equal((await handler(req([{role:'system',content:'Hi'}]),env)).status,400));
test('unapproved origin rejected',async()=>assert.equal((await handler(req([{role:'user',content:'Hi'}],'https://other.example'),env)).status,403));
test('all seven routes configured',()=>assert.equal(Object.keys(routeMeta).length,7));
