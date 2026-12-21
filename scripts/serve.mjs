import http from 'node:http';
import {readFile} from 'node:fs/promises';
import path from 'node:path';
const root=path.resolve('web');
const types={'.html':'text/html; charset=utf-8','.js':'text/javascript; charset=utf-8','.css':'text/css; charset=utf-8','.wasm':'application/wasm'};
const server=http.createServer(async(req,res)=>{
 try {
  const p=decodeURIComponent(new URL(req.url,'http://localhost').pathname);
  const file=path.resolve(root,'.'+(p==='/'?'/index.html':p));
  if (!file.startsWith(root+path.sep)) {res.writeHead(403).end();return;}
  const data=await readFile(file);
  res.writeHead(200,{'Content-Type':types[path.extname(file)]??'application/octet-stream','X-Content-Type-Options':'nosniff','Cache-Control':'no-store','Permissions-Policy':'camera=(), microphone=(), geolocation=()'}).end(data);
 }catch {res.writeHead(404).end('Not found');}
});
server.listen(Number(process.env.PORT??8080),'127.0.0.1',()=>console.log('Local diagnostic: http://127.0.0.1:8080'));
