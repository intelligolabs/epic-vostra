(() => {
  const config=window.VISITOR_COUNTER_CONFIG||{},badge=document.getElementById('visitor-badge');
  if(!config.site||!['https:','http:'].includes(location.protocol)||!Array.isArray(config.allowedHosts)||!config.allowedHosts.includes(location.hostname))return;
  let url;try{url=new URL(config.site);}catch{return;}
  if(url.protocol!=='https:'||!/^[a-z0-9][a-z0-9-]*\.goatcounter\.com$/i.test(url.hostname))return;
  const base=url.origin;
  window.goatcounter={path:()=>location.pathname.replace(/index\.html$/,'')};
  const script=document.createElement('script');script.async=true;script.src='https://gc.zgo.at/count.js';script.dataset.goatcounter=base+'/count';document.head.appendChild(script);
  fetch(base+'/counter/TOTAL.json',{credentials:'omit',referrerPolicy:'no-referrer'}).then(r=>{if(!r.ok)throw Error('Counter unavailable');return r.json();}).then(data=>{
    const count=String(data.count??'');if(!/^[0-9][0-9,. ]*$/.test(count))return;
    document.getElementById('visitor-count').textContent=count;badge.hidden=false;badge.title=count+' page visits';badge.setAttribute('aria-label',count+' page visits');
  }).catch(()=>{badge.hidden=true;});
})();
