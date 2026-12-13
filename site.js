const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n};
const link=(text,url)=>{const a=el('a',text);a.href=url;return a};
const url=e=>'event.html?id='+encodeURIComponent(e.id);
if(document.getElementById('timeline')){
 for(const [heading,text] of Object.entries(content.intro)){const s=el('section');s.append(el('h3',heading),el('p',text));document.getElementById('intro').append(s)}
 for(const key of ['message','structure'])document.getElementById(key).textContent=content[key];
 for(const e of content.events){const a=link('',url(e));a.className='event';const label=el('div');label.className='label';label.append(el('strong',e.title),el('small',e.reference));const track=el('div');track.className='track';const dot=el('span');dot.className='dot';track.append(dot);a.append(label,track);document.getElementById('timeline').append(a)}
}
if(document.getElementById('event-content')){
 const root=document.getElementById('event-content');const i=content.events.findIndex(e=>e.id===new URLSearchParams(location.search).get('id'));const e=content.events[i];
 if(!e){root.append(el('h2','Event not found'),link('Return home','index.html'))}else{
 document.title=e.title+' | A Journey Through Acts';document.getElementById('event-title').textContent=e.title;root.append(el('p',e.reference),el('h3','Summary'),el('p',e.summary),el('h3','Contribution to the section'),el('p',e.contribution));
 if(e.journey)root.append(el('h3','Missionary journey map'),el('p','Interactive map to be added.'));
 for(const image of e.images||[]){const f=el('figure');const img=el('img');img.src=image.src;img.alt=image.alt;f.append(img,el('figcaption',image.credit));root.append(f)}
 root.append(el('h3','Sources'),el('p',e.sources));const p=el('div');p.className='pager';if(i>0)p.append(link('← Previous',url(content.events[i-1])));p.append(link('Timeline','index.html#timeline'));if(i<content.events.length-1)p.append(link('Next →',url(content.events[i+1])));root.append(p);
 }}
