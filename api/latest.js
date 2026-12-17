const get=(s,key)=>s.split('<'+key+'>')[1]?.split('</'+key+'>')[0]||''
const decode=s=>s.replace(/&quot;/g,'"').replace(/&apos;|&#39;/g,"'").replace(/&amp;/g,'&').replace(/&lt;/g,'<').replace(/&gt;/g,'>')
async function read(id){
const r=await fetch('https://www.youtube.com/feeds/videos.xml?channel_id='+id,{signal:AbortSignal.timeout(6500)})
if(!r.ok)throw Error(String(r.status))
return (await r.text()).split('<entry>').slice(1).map(e=>[get(e,'yt:videoId'),decode(get(e,'name')),Number(e.match(/statistics views="(\d+)"/)?.[1])||0,decode(get(e,'title')),get(e,'published')]).filter(a=>/^[\w-]{11}$/.test(a[0])&&a[3]&&Date.parse(a[4]))
}
const ids=["UC3cC3fqGreVygtVtfGIRDGg","UCzSSoloGEz10HALUAbYhngQ","UC8-7pru0QwKdJiMjNIIY2sg","UCdAeRRjq6vjnAkxatZVxxxg","UCcR4cyQyAF-guvk7Wm5Lbqg","UC5ovaFtNA0Jbq7mf0vdKYjg","UCh4MM4hem0JbbKpXKtyHYBw","UCPDis9pjXuqyI7RYLJ-TTSA","UCnNZkGsAg0chPOqvl7dvpDA","UCuunebfqIi8uCzAs_fO1D6Q","UCbbtHuBeqqlRB9yNr_Hpc7w","UC_zEzzq54Rm0iy7lmmZbCIg","UCIJ0lLcABPdYGp7pRMGccAQ","UCdC0An4ZPNr_YiFiYoVbwaw","UC9-OpMMVoNP5o10_Iyq7Ndw","UC4oVjJptcsvtgIMrdIUQYlQ","UCnQWRzqPuCpOw0aJ4HwQjIQ","UCiWLfSweyRNmLpgEHekhoAg","UCzjCLVc51C1m5Vb-UIk6HtA","UCqQo7ewe87aYAe7ub5UqXMw","UCWy2Nhg0PGv21NjMFRH7HBw","UCSlyP9TyhaqjucGL5sdpQGg","UCblfuW_4rakIf2h6aqANefA","UChuLeaTGRcfzo0UjL-2qSbQ","UCZFhj_r-MjoPCFVUo3E1ZRg","UC5f5IV0Bf79YLp_p9nfInRA","UCPHKMJbis1c0R7d7WJQ35tA","UC3vQEjRhwgH2HAOBKwLjxNA","UCVq1Crat76rKsgu6WosKwmA","UCma7hhYJ3bfEhZgw3xl77ww","UCRs1pHnES3QDdh43xbjOmzw","UC8rsSpYAMM255JS77jFFU0w","UCbp9MyKCTEww4CxEzc_Tp0Q","UCXGR70CkW_pXb8n52LzCCRw","UCjvGPQTRr2eIEhthL5y31VQ","UCbCJmNKAL85O1VFeD6Wj60g","UCMyOj6fhvKFMjxUCp3b_3gA","UCJFp8uSYCjXOMnkUyb3CQ3Q","UCIEv3lZ_tNXHzL3ox-_uUGQ","UCP0_k4INXrwPS6HhIyYqsTg","UCb8vrqP8Z7Oz9ZTYvUtjUHQ","UC86suRFnqiw8zN6LIYxddYQ","UClXCcQUKm9D2_HpA4CqMz5w","UC56D-IHcUvLVFTX_8NpQMXg","UCq8DICunczvLuJJq414110A","UCnmGIkw-KdI0W5siakKPKog","UCsVXjNRWJMyXViNLM2pyMfg","UCyagEfIN1okQ-s996XAqCFQ","UC8OLbj16fBLLbwhjTo2GW1w","UCd07rKJ7Q0pg5ths7Pz8k8Q","UCUK0HBIBWgM2c4vsPhkYY4w","UC-pnSdXRsSi44apSO5RXjlw","UCb31gOY6OD8ES0zP8M0GhAw","UCb0xfM3HGOsqPYNAocXXNAQ","UCaRH3rDr3K3CEfhVqu5mgUQ","UCydKucK3zAWRuHKbB4nJjtw","UCHEf6T_gVq4tlW5i91ESiWg","UCDVYQ4Zhbm3S2dlz7P1GBDg","UCtInrnU3QbWqFGsdKT1GZtg","UCQZi2YXSxc6BSK4mZHql8ag","UCWJ2lWNubArHWmf3FIHbfcQ","UC3339WgBDKIcxTfywuSmG8w"]
module.exports=async(req,res)=>{
const {getCache}=await import('@vercel/functions')
const cache=getCache(),now=Date.now()
const key='rankradar:daily:v3'
const prev=await cache.get(key).catch(()=>null)
res.setHeader('Cache-Control','public,s-maxage=1800,stale-while-revalidate=120')
if(prev?.rows?.length && now-prev.time<1800000)return res.json(prev)
let rows=[],feeds=0
for(let i=0;i<ids.length;i+=12){
let results=await Promise.allSettled(ids.slice(i,i+12).map(read))
for(let r of results)if(r.value?.length){rows.push(...r.value);feeds++}
}
if(!rows.length&&prev)return res.json(prev)
const seen=new Map((prev?.rows||[]).map(x=>[x[0],x]))
rows=rows.map(r=>{
let last=seen.get(r[0])
if(!last)return [...r,r[2],now]
let [,,,,,base,start]=last
if(now-start>86400000||!base)return [...r,last[2],prev.time]
return [...r,base,start]
})
const out={rows,time:now,feeds,total:ids.length}
if(feeds>ids.length/2)await cache.set(key,out,{ttl:259200}).catch(()=>{})
return res.json(out)
}
