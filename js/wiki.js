for (const el of document.querySelectorAll('.wk_hider_title')) {
 const box=el.parentElement.parentElement;
 box.classList.replace('wk_hider_box_opened','wk_hider_box');
 el.tabIndex=0;
 el.setAttribute('role','button');
 const sync=()=>el.setAttribute('aria-expanded',box.classList.contains('wk_hider_box_opened'));
 sync();
 el.onclick=()=>{box.className=box.className==='wk_hider_box'?'wk_hider_box_opened':'wk_hider_box';sync();fit()};
 el.onkeydown=e=>{if(['Enter',' '].includes(e.key)){e.preventDefault();el.click()}};
}
const tables=[...document.querySelectorAll('table')].filter(t=>!t.parentElement.closest('table'));
for(const t of tables){
 const wrap=document.createElement('div');
 wrap.className='scroll';
 t.before(wrap);wrap.append(t);
}
function fit(){
 for(const t of tables){
  if(!t.classList.contains('mosaic'))continue;
  const w=t.parentElement.clientWidth;
  if(!w)continue;
  t.style.zoom=1;
  const width=t.offsetWidth;
  if(width>w && width<=680)t.style.zoom=w/width;
 }
}
addEventListener('resize',fit);addEventListener('load',fit);fit();
