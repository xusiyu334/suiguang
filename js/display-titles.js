// One title-motion system for the original site and the appended science chapter.
const reduced=matchMedia('(prefers-reduced-motion: reduce)');
export const titleMotionConfig={threshold:.12,rootMargin:'0px 0px -3% 0px',resetMargin:'24% 0px 24% 0px'};
// Keep the source text and inline emphasis. Only add aria-hidden visual glyphs.
function prepare(title){
 if(title.classList.contains('display-title'))return;
 const accessible=title.innerText.replace(/\s+/g,' ').trim();
 title.setAttribute('aria-label',accessible);if(title.matches('.sc-en'))title.setAttribute('role','img');title.classList.add('display-title','science-motion-title');
 const source=[...title.childNodes];let lineIndex=0,charIndex=0;
 let line=document.createElement('span');line.className='display-line';line.setAttribute('aria-hidden','true');
 const fragment=document.createDocumentFragment();fragment.append(line);
 function append(nodes,parent){
  for(const node of nodes){
   if(node.nodeType===Node.TEXT_NODE){
    for(const char of Array.from(node.textContent)){
     if(char==='\n'||char==='\r')continue;
     const glyph=document.createElement('span');glyph.className='type-char';glyph.textContent=char===' '?'\u00a0':char;
     glyph.style.setProperty('--char-index',charIndex++);glyph.style.setProperty('--line-index',lineIndex);parent.append(glyph);
    }
   }else if(node.nodeType===Node.ELEMENT_NODE){
    if(node.tagName==='BR'){lineIndex++;charIndex=0;line=document.createElement('span');line.className='display-line';line.setAttribute('aria-hidden','true');fragment.append(line);parent=line}
    else{const copy=node.cloneNode(false);parent.append(copy);append([...node.childNodes],copy)}
   }
  }
 }
 append(source,line);title.replaceChildren(fragment);
}
document.querySelectorAll('#science .sc-en,#science-title,#science .sc-heading h3,#sc-references-title').forEach(prepare);
const titles=[...document.querySelectorAll('.display-title')];
let revealObserver,resetObserver;
function setup(){
 revealObserver?.disconnect();resetObserver?.disconnect();
 titles.forEach(t=>t.classList.remove('type-ready','type-visible'));
 if(reduced.matches)return;
 revealObserver=new IntersectionObserver(entries=>{for(const e of entries)if(e.isIntersecting)e.target.classList.add('type-visible')},titleMotionConfig);
 // A separate outer boundary fixes titles failing to replay: the former observer
 // stopped reporting once they left its small intersection threshold.
 resetObserver=new IntersectionObserver(entries=>{for(const e of entries)if(!e.isIntersecting)e.target.classList.remove('type-visible')},{threshold:0,rootMargin:titleMotionConfig.resetMargin});
 titles.forEach(t=>{t.classList.add('type-ready');revealObserver.observe(t);resetObserver.observe(t)});
}
Promise.race([document.fonts.load('900 64px "SuiGuang Display"'),new Promise(resolve=>setTimeout(resolve,1800))]).then(setup,setup);
reduced.addEventListener('change',setup);

