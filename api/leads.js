const MAX_BODY=16_384;
const allowedOrigin=(origin)=>{const configured=(process.env.APP_ORIGINS||'').split(',').map(x=>x.trim()).filter(Boolean);return !origin||configured.includes(origin)};
export default async function handler(req,res){
 res.setHeader('Cache-Control','no-store');res.setHeader('X-Content-Type-Options','nosniff');
 if(req.method!=='POST'){res.setHeader('Allow','POST');return res.status(405).json({error:'Method not allowed'})}
 if(!allowedOrigin(req.headers.origin))return res.status(403).json({error:'Origin not allowed'});
 const raw=typeof req.body==='string'?req.body:JSON.stringify(req.body??{});if(raw.length>MAX_BODY)return res.status(413).json({error:'Payload too large'});
 let body;try{body=typeof req.body==='string'?JSON.parse(req.body):req.body}catch{return res.status(400).json({error:'Invalid JSON'})}
 const name=typeof body?.name==='string'?body.name.trim():'';const service=typeof body?.service==='string'?body.service.trim():'';
 if(name.length<2||name.length>100||service.length<2||service.length>80||body?.consent!==true)return res.status(400).json({error:'Valid name, service and explicit consent are required'});
 const url=process.env.SUPABASE_URL,key=process.env.SUPABASE_SERVICE_ROLE_KEY;
 if(!url||!key)return res.status(503).json({error:'Lead storage is not configured. No data was stored.'});
 try{const r=await fetch(url.replace(/\\/$/,'')+'/rest/v1/leads',{method:'POST',headers:{apikey:key,Authorization:'Bearer '+key,'Content-Type':'application/json',Prefer:'return=minimal'},body:JSON.stringify({name,service,consent:true,consented_at:new Date().toISOString(),source:'website'})});if(!r.ok){const detail=await r.text();console.error('lead_storage_failed',r.status,detail.slice(0,300));return res.status(502).json({error:'Could not securely store enquiry'})}return res.status(201).json({accepted:true})}catch(e){console.error('lead_storage_error',e?.message);return res.status(502).json({error:'Storage provider unavailable'})}
}
