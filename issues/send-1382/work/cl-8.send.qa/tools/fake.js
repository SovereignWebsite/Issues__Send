// Made-up OpenRouter, as in Site__Platform__Openrouter tests/pictures.test.mjs. Site from 127.0.0.1; every other host aborted.
const fs=require('fs');const KEY='sk-or-'+'made-up-for-a-qa-walk-0001';
const PNG=fs.readFileSync(__dirname+'/../out/made-up-result.png').toString('base64');
const day=()=>new Date(Date.now()+864e5).toISOString();
module.exports=async function fake(ctx,o={}){const log={asked:[],blocked:new Set(),images:0};const info=o.info||{limit:2,limit_remaining:2,expires_at:day()};
 await ctx.route('**/*',async r=>{const q=r.request(),u=new URL(q.url());const cors={'access-control-allow-origin':'*','access-control-allow-headers':'*, authorization'};
  if(u.hostname==='127.0.0.1')return r.continue();
  if(u.hostname!=='openrouter.ai'){log.blocked.add(u.hostname);return r.abort();}
  if(q.method()==='OPTIONS')return r.fulfill({status:204,headers:cors});
  log.asked.push(u.pathname);
  if(u.pathname==='/auth')return r.fulfill({contentType:'text/html',body:`<script>location.replace('${u.searchParams.get('callback_url')}?code=abcd1234&state=${encodeURIComponent(u.searchParams.get('state'))}')</script>`});
  if(u.pathname==='/api/v1/auth/keys')return r.fulfill({headers:cors,json:{key:KEY}});
  if(u.pathname==='/api/v1/key')return r.fulfill({headers:cors,json:{data:{is_management_key:false,is_provisioning_key:false,limit_reset:null,...info}}});
  if(u.pathname==='/api/v1/images'){log.images++;return r.fulfill({headers:cors,json:{created:1,data:[{b64_json:PNG,media_type:'image/png'}],usage:{cost:0.039}}});}
  return r.abort();});return log;};
