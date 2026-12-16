const key='quokka-'+self.registration.scope
const files=['index.html','manifest.webmanifest','icon-192.png','icon-512.png','apple-touch-icon.png']
self.addEventListener('install',e=>e.waitUntil(caches.open(key).then(c=>c.addAll(files))))
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 const r=e.request
 if(r.method!=='GET'||!r.url.startsWith(self.registration.scope))return
 const file=r.mode==='navigate'?'index.html':r.url.slice(self.registration.scope.length)
 if(!files.includes(file))return
 e.respondWith((async()=>{
  const c=await caches.open(key)
  try{
   const response=await fetch(r,{cache:'no-cache'})
   if(response.ok){await c.put(file,response.clone());return response}
   return await c.match(file)||response
  }catch{return await c.match(file)||Response.error()}
 })())
})
