const maps=document.querySelectorAll('a.zoom');
if(maps.length){
 const dlg=document.createElement('dialog');
 dlg.setAttribute('aria-label','Просмотр карты');
 dlg.innerHTML='<nav><button aria-label="Уменьшить">−</button><button>100%</button><button aria-label="Увеличить">+</button><button>Закрыть</button></nav><div><img alt="Карта"></div>';
 document.body.append(dlg);
 const [minus,reset,plus,close]=dlg.querySelectorAll('button'),box=dlg.querySelector('div'),img=dlg.querySelector('img');
 let scale=1;
 function zoom(s){
  const x=(box.scrollLeft+box.clientWidth/2)/box.scrollWidth,y=(box.scrollTop+box.clientHeight/2)/box.scrollHeight;
  scale=Math.min(6,Math.max(.25,s));img.style.width=Math.round(img.naturalWidth*scale)+'px';
  box.scrollLeft=x*box.scrollWidth-box.clientWidth/2;box.scrollTop=y*box.scrollHeight-box.clientHeight/2;
 }
 maps.forEach((a,i)=>a.onclick=e=>{
  e.preventDefault();img.style.width="";dlg.showModal();
  img.onload=()=>{zoom(Math.min(1,box.clientWidth/img.naturalWidth,innerHeight*.77/img.naturalHeight));box.scrollTo(0,0)};
  img.src=a.href;if(img.complete)img.onload();
 });
 plus.onclick=()=>zoom(scale*1.5);minus.onclick=()=>zoom(scale/1.5);reset.onclick=()=>zoom(1);
 close.onclick=()=>dlg.close();dlg.onclick=e=>{if(e.target===dlg)dlg.close()};
 img.ondblclick=plus.onclick;
 box.onwheel=e=>{if(!e.ctrlKey){e.preventDefault();zoom(scale*(e.deltaY<0?1.15:1/1.15))}};
}

