import {createServer} from 'node:http';
import {Readable} from 'node:stream';
import {readFile} from 'node:fs/promises';
import {createChatHandler} from './chat.mjs';
const server=createServer(async(req,res)=>{
  try {
    const resume=await readFile(new URL('../public/resume.md',import.meta.url),'utf8');
    const request=new Request('http://127.0.0.1:8787'+req.url,{method:req.method,headers:req.headers,...(['GET','HEAD'].includes(req.method)?{}:{body:Readable.toWeb(req),duplex:'half'})});
    const result=await createChatHandler(resume)(request,process.env);
    res.writeHead(result.status,Object.fromEntries(result.headers));
    if(result.body) Readable.fromWeb(result.body).pipe(res); else res.end();
  } catch {if(!res.headersSent)res.writeHead(500);res.end();}
});
server.listen(8787,'127.0.0.1',()=>console.log('Local chat API listening on port 8787'));
