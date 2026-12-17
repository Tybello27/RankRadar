const {createHash}=require('node:crypto')
module.exports=async(req,res)=>{
const q=String(req.query.q||'').trim().toLowerCase().replace(/\s+/g,' '),page=Number(req.query.page||0)
if(req.method!=='GET'||!q||q.length>100||!Number.isInteger(page)||page<0||page>9)return res.status(400).json({error:'Invalid search.'})
const key=process.env.YOUTUBE_API_KEY
if(!key)return res.status(503).json({error:'Search configuration missing.'})
try{
const {getCache}=await import('@vercel/functions'),cache=getCache()
const hash=s=>createHash('sha256').update(s).digest('hex')
const days=[1,7,30,90,180,365].includes(+req.query.days)?+req.query.days:7
const sort=req.query.sort==='date'?'date':'viewCount'
const id='ranksearch7:'+hash(JSON.stringify([q,days,sort]))+':'
let hit=await cache.get(id+page)
if(hit)return res.json(hit)
const cursor=String(req.query.cursor||'')
const token=page&&/^[a-zA-Z0-9_=-]{1,256}$/.test(cursor)?cursor:page?(await cache.get(id+(page-1)))?.next:null
if(page&&!token)return res.status(400).json({error:'Search expired. Select Restart search.'})
let bucket='rrlimit:'+hash((req.headers['x-real-ip']||'shared')+':'+Math.floor(Date.now()/60000))
const count=await cache.get(bucket)||0
if(count>=8)return res.status(429).json({error:'Please wait a minute before searching again.'})
await cache.set(bucket,count+1,{ttl:90})
async function api(path,params){
const r=await fetch('https://www.googleapis.com/youtube/v3/'+path+'?'+new URLSearchParams(params),{headers:{'X-Goog-Api-Key':key},signal:AbortSignal.timeout(10000)})
const body=await r.json()
if(!r.ok)throw Error(body.error?.errors?.[0]?.reason||'requestFailed')
return body}
const data=await api('search',{part:'snippet',type:'video',q:q.includes('funny')?q:q+' funny',videoDuration:'short',order:sort,maxResults:50,relevanceLanguage:'en',safeSearch:'moderate',publishedAfter:new Date(Date.now()-days*86400000).toISOString(),...(token?{pageToken:token}:{})})
let ids=data.items.map(x=>x.id.videoId).join(',')
let videos=ids?(await api('videos',{part:'snippet,statistics,contentDetails',id:ids})).items:[]
let channels=[...new Set(videos.map(v=>v.snippet.channelId))]
let subs={}
if(channels.length){
let details=await api('channels',{part:'statistics',id:channels.join(',')})
for(let c of details.items||[])if(!c.statistics.hiddenSubscriberCount)subs[c.id]=Number(c.statistics.subscriberCount)
}
let rows=videos.map(v=>{
let m=/^PT(?:(\d+)M)?(?:(\d+)S)?$/.exec(v.contentDetails.duration)
let sec=m?Number(m[1]||0)*60+Number(m[2]||0):0
return [v.id,v.snippet.channelTitle,Number(v.statistics.viewCount),v.snippet.title,v.snippet.publishedAt,sec,subs[v.snippet.channelId]||0]
}).filter(r=>/^[\w-]{11}$/.test(r[0])&&r[5]>0&&r[5]<=180&&r[2]>0)
let result={rows,next:page<9&&data.nextPageToken||null}
await cache.set(id+page,result,{ttl:3600})
res.json(result)
}catch(e){const code=['quotaExceeded','dailyLimitExceeded','forbidden','accessNotConfigured','keyInvalid','rateLimitExceeded'].includes(e.message)?e.message:'unavailable'
res.status(503).json({error:'YouTube search '+code+'. Try again later or use the external search.'})}}
