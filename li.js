/* KL LinkedIn helpers, shared by the Social tab and My week.
   Posts, images, numbers and ticks live only in this iPad's storage (IndexedDB 'kl-social'):
   'li-posts' = the posts, 'li-meta' = {id:{posted,date,removed}}, 'li-stats' = {id:{numbers}}.
   Slots: Monday and Friday. The next post that isn't posted takes the next free slot from today,
   so a missed slot just rolls on to the next one. A date set by hand always wins. */
const KLLI=(()=>{
  const iso=d=>{const z=new Date(d.getTime()-d.getTimezoneOffset()*60000);return z.toISOString().slice(0,10)};
  const fromIso=s=>{const [y,m,d]=s.split('-').map(Number);return new Date(y,m-1,d)};
  const SLOT_DAYS=[1,5];/* Monday, Friday */
  const SKIP=['12-24','12-25','12-26','12-31','01-01'];/* quiet days on LinkedIn */
  function live(posts,meta){return (posts||[]).filter(p=>!(meta[p.id]&&meta[p.id].removed)).sort((a,b)=>(a.n||0)-(b.n||0)||String(a.added||'').localeCompare(String(b.added||'')))}
  function schedule(posts,meta,todayIso){meta=meta||{};const out={};const ps=live(posts,meta);const taken=new Set();
    ps.forEach(p=>{const m=meta[p.id]||{};if(m.posted){out[p.id]={date:m.posted,posted:true};taken.add(m.posted)}else if(m.date){out[p.id]={date:m.date,fixed:true};taken.add(m.date)}});
    let d=fromIso(todayIso||iso(new Date()));let guard=0;
    const next=()=>{while(guard++<800){const s=iso(d);const ok=SLOT_DAYS.includes(d.getDay())&&!SKIP.includes(s.slice(5))&&!taken.has(s);d.setDate(d.getDate()+1);if(ok)return s}return null};
    ps.forEach(p=>{if(out[p.id])return;const s=next();if(s)out[p.id]={date:s,auto:true}});
    return out}
  const monday=d=>{const x=new Date(d.getFullYear(),d.getMonth(),d.getDate());x.setDate(x.getDate()-((x.getDay()+6)%7));return x};
  function postedInWeek(meta,weekIso){const s=fromIso(weekIso),e=new Date(s);e.setDate(e.getDate()+7);return Object.values(meta||{}).filter(m=>m&&m.posted&&!m.removed&&fromIso(m.posted)>=s&&fromIso(m.posted)<e).length}
  return {schedule,live,postedInWeek,monday,iso,fromIso};
})();
