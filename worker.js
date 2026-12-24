const CORS={ "Access-Control-Allow-Origin":"*", "Access-Control-Allow-Methods":"GET,POST,OPTIONS", "Access-Control-Allow-Headers":"Content-Type,X-Remote-Key" };
const json=(x,status=200)=>new Response(JSON.stringify(x),{status,headers:{...CORS,"Content-Type":"application/json"}});
export default {async fetch(req,env){
 if(req.method==="OPTIONS")return new Response(null,{headers:CORS});
 const u=new URL(req.url),device=u.searchParams.get("device")||"livingroom";
 if(req.method==="GET"&&u.pathname==="/command"){let raw=await env.TV_REMOTE.get(device);return json({command:raw?JSON.parse(raw):null});}
 if(req.method==="POST"&&u.pathname==="/command"){if(req.headers.get("X-Remote-Key")!==env.REMOTE_KEY)return json({error:"unauthorized"},401);let b=await req.json();b.id=Date.now();await env.TV_REMOTE.put(b.device||device,JSON.stringify(b),{expirationTtl:3600});return json({ok:true,id:b.id});}
 return json({error:"not found"},404);
}};