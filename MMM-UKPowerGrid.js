Module.register('MMM-UKPowerGrid', {
 defaults: {updateInterval:300000, width:300, useColors:true, showDemand:true, showCarbon:true, showSummary:true, showMix:true, showZero:false, showUpdated:true, showSource:false, staleAfter:3600000},
 getStyles(){return ['MMM-UKPowerGrid.css'];},
 start(){this.gridData={};this.domReady=false;this.suspended=false;Log.info('[MMM-UKPowerGrid] Frontend started');},
 notificationReceived(n){if(n==='DOM_OBJECTS_CREATED'&&!this.domReady){this.domReady=true;Log.info('[MMM-UKPowerGrid] DOM ready');if(!this.suspended)this.beginPolling();}},
 beginPolling(){clearInterval(this.timer);this.sendSocketNotification('GRID_FETCH');this.timer=setInterval(()=>this.sendSocketNotification('GRID_FETCH'),Math.max(60000,this.config.updateInterval));},
 suspend(){this.suspended=true;clearInterval(this.timer);},
 resume(){this.suspended=false;if(this.domReady)this.beginPolling();},
 socketNotificationReceived(n,p){if(n==='GRID_DATA'){this.gridData=p||{};if(this.domReady)this.updateDom(0);}},
 getHeader(){return (this.gridData && this.config.showUpdated && this.gridData.fetched ? (this.config.header||'UK Power Grid')+' ('+new Date(this.gridData.fetched).toLocaleTimeString('en-GB',{hour:'2-digit',minute:'2-digit'})+')' : this.config.header||'UK Power Grid');},
 getDom(){const c=this.config,d=this.gridData||{},w=document.createElement('div');w.className='ukpg small'+(c.useColors?' ukpg-colors':'');w.style.width=Math.max(160,Number(c.width)||300)+'px';
 const add=(parent,cls,t)=>{const e=document.createElement('div');e.className=cls;e.textContent=t||'';parent.appendChild(e);return e;};
 const line=(label,value,cls='')=>{const r=add(w,'ukpg-line');add(r,'dimmed',label);add(r,'bright '+cls,value);};
 const stale=x=>!x||Date.now()-Date.parse(x)>c.staleAfter;
 const mark=(key,x)=>d.errors?.includes(key)||stale(x)?' *':'';
 if(c.showDemand)line('National demand',d.demand? (d.demand.mw/1000).toFixed(2)+' GW'+mark('demand',d.demand.time):'—');
 if(c.showCarbon)line('Carbon intensity',d.carbon?d.carbon.value+' gCO₂/kWh'+mark('carbon',d.carbon.time):'—',d.carbon?'ukpg-'+d.carbon.index.replace(/[^a-z]/g,''):'');
 if(c.showCarbon&&d.carbon)add(w,'ukpg-note dimmed',d.carbon.index+' · '+(d.carbon.forecast?'forecast':'estimated actual'));
 if(c.showSummary){line('Renewables',d.mix?d.mix.renewable.toFixed(1)+'%'+mark('mix',d.mix.time):'—');line('Low carbon',d.mix?d.mix.lowCarbon.toFixed(1)+'%'+mark('mix',d.mix.time):'—');}
 if(c.showMix&&d.mix){add(w,'ukpg-section dimmed','Generation mix'+mark('mix',d.mix.time));for(const f of d.mix.fuels){if(!c.showZero&&f.perc===0)continue;const r=add(w,'ukpg-fuel');add(r,'ukpg-name',f.fuel);const track=add(r,'ukpg-track');const bar=add(track,'ukpg-bar ukpg-'+f.fuel.replace(/[^a-z]/g,''));bar.style.width=Math.max(0,Math.min(100,f.perc))+'%';add(r,'ukpg-pct',f.perc.toFixed(1)+'%');}}
 if(!d.fetched)add(w,'dimmed',d.errors?'Waiting for grid data':'Loading grid data…');else if(d.errors?.length||[c.showDemand&&d.demand?.time,c.showCarbon&&d.carbon?.time,(c.showMix||c.showSummary)&&d.mix?.time].filter(Boolean).some(stale))add(w,'ukpg-note dimmed','* Delayed or cached reading');
 if(c.showSource)add(w,'ukpg-note dimmed','NESO Carbon Intensity / Elexon');return w;}
});
