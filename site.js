const el=(tag,text)=>{const n=document.createElement(tag);if(text!==undefined)n.textContent=text;return n};
const link=(text,url)=>{const a=el('a',text);a.href=url;return a};
const url=e=>'event.html?id='+encodeURIComponent(e.id);
function notes(root,items){if(!items?.length)return;root.hidden=false;root.classList.add('notes');root.append(el('h3','Notes'));const list=el('ol');for(const item of items)list.append(el('li',item));root.append(list)}
function eventLink(e,i){const a=link('',url(e));a.className='event '+(i%2?'below':'above');const label=el('div');label.className='label';label.append(el('strong',e.title),el('small',e.reference));const track=el('div');track.className='track';const dot=el('span');dot.className='dot';track.append(dot);a.append(label,track);return a}
if(document.getElementById('timeline')){
 for(const [heading,text] of Object.entries(content.intro)){const s=el('section');s.append(el('h3',heading),el('p',text));document.getElementById('intro').append(s)}
 document.getElementById('message').textContent=content.message;
 const timeline=document.getElementById('timeline');let group,previous;
 content.events.forEach((e,i)=>{const section=(content.sections||[]).find(s=>s.id===e.section);const key=section?.id||'';if(i===0||key!==previous){group=el('section');group.className='timeline-group';const head=el('div');head.className='group-heading';if(section){const details=el('details');details.append(el('summary',section.title),el('small',section.reference||''),el('p',section.description||'Add your section analysis in content.js.'));head.append(details)}group.append(head);const track=el('div');track.className='group-events';group.append(track);timeline.append(group);previous=key}group.querySelector('.group-events').append(eventLink(e,i))});
 notes(document.getElementById('home-notes'),content.homeNotes);
}
if(document.getElementById('event-content')){
 const root=document.getElementById('event-content');const i=content.events.findIndex(e=>e.id===new URLSearchParams(location.search).get('id'));const e=content.events[i];
 if(!e){root.append(el('h2','Event not found'),link('Return home','index.html'))}else{
 document.title=e.title+' | A Journey Through Acts';document.getElementById('event-title').textContent=e.title;const ref=el('p',e.reference);ref.className='event-reference';root.append(ref);const layout=el('div');layout.className='event-layout';const prose=el('section');prose.append(el('h3','Summary'),el('p',e.summary));if(e.contribution)prose.append(el('p',e.contribution));layout.append(prose);
 if(e.images?.length){const gallery=el('div');for(const image of e.images){const f=el('figure');const img=el('img');img.src=image.src;img.alt=image.alt;f.append(img,el('figcaption',image.credit));gallery.append(f)}layout.append(gallery);layout.classList.add('with-images')}root.append(layout);
 if(e.journey)root.append(el('h3','Missionary journey map'),el('p','Interactive map to be added.'));
 const foot=el('section');const citations=e.notes?.length?e.notes:(e.sources&&e.sources!=='Add citations.'?[e.sources]:[]);if(citations.length){notes(foot,citations);root.append(foot)}const p=el('div');p.className='pager';if(i>0)p.append(link('← Previous',url(content.events[i-1])));p.append(link('Timeline','index.html#timeline'));if(i<content.events.length-1)p.append(link('Next →',url(content.events[i+1])));root.append(p);
 }}
