const fs=require('node:fs'),http=require('node:http'),path=require('node:path'),port=35305
const assets={'index.html':'text/html; charset=utf-8','sw.js':'text/javascript','manifest.webmanifest':'application/manifest+json','icon-192.png':'image/png','icon-512.png':'image/png'}
const url='http://127.0.0.1:'+port
const seed=JSON.parse(fs.readFileSync(path.join(__dirname,'index.html'),'utf8').split('const seed=')[1].split('\n')[0])
const allowed=new Set(seed.all.flatMap(r=>[r.map,...r.links,...r.imgs,...r.vid,...r.fb,...r.ig]).filter(u=>u?.startsWith('https://')))
http.createServer(async(req,res)=>{
 if(req.headers.host!=='127.0.0.1:'+port||req.method!=='GET'){res.writeHead(403);return res.end()}
 try{let u=new URL(req.url,url),name=u.pathname.slice(1)||'index.html'
 if(name==='check'){
 let link=u.searchParams.get('u');res.setHeader('Cache-Control','no-store')
 if(!allowed.has(link)||req.headers['sec-fetch-site']!=='same-origin')return res.end('0')
 let r=await fetch(link,{method:'HEAD',redirect:'manual',signal:AbortSignal.timeout(7000)})
 return res.end(String(r.status))}
 if(!Object.hasOwn(assets,name)){res.writeHead(404);return res.end()}
 res.setHeader('Content-Type',assets[name]);res.setHeader('Cache-Control','no-cache')
 res.end(fs.readFileSync(path.join(__dirname,name)))
 }catch{res.end('0')}
}).listen(port,'127.0.0.1',()=>{console.log('Noces 35 • '+url+' • Ctrl+C to stop');if(process.platform==='win32'&&!process.argv.includes('--test'))require('child_process').execFile('rundll32.exe',['url.dll,FileProtocolHandler',url])})
