(() => {
  const config=window.VISITOR_COUNTER_CONFIG||{};
  if(!config.site||!['https:','http:'].includes(location.protocol)||!Array.isArray(config.allowedHosts)||!config.allowedHosts.includes(location.hostname))return;
  let url;try{url=new URL(config.site);}catch{return;}
  if(url.protocol!=='https:'||!/^[a-z0-9][a-z0-9-]*\.goatcounter\.com$/i.test(url.hostname))return;
  window.goatcounter={path:()=>location.pathname.replace(/index\.html$/,'')};
  const script=document.createElement('script');script.async=true;script.src='https://gc.zgo.at/count.js';script.dataset.goatcounter=url.origin+'/count';document.head.appendChild(script);
})();
