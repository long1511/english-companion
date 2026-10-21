import http from 'node:http';
import {readFile} from 'node:fs/promises';
const files={'/':'index.html','/app.js':'app.js','/skills.mjs':'skills.mjs','/corrections.mjs':'corrections.mjs','/style.css':'style.css'};
http.createServer(async(req,res)=>{
 const name=files[new URL(req.url,'http://localhost').pathname];
 if(!name){res.writeHead(404);return res.end('Not found');}
 try{const data=await readFile(new URL('./dist/'+name,import.meta.url));res.writeHead(200,{'Content-Type':/\.m?js$/.test(name)?'text/javascript; charset=utf-8':name.endsWith('.css')?'text/css; charset=utf-8':'text/html; charset=utf-8','Cache-Control':'no-store'});res.end(data);}catch{res.writeHead(500);res.end('Unable to load app');}
}).listen(3000,'127.0.0.1',()=>console.log('English Companion: http://localhost:3000'));
