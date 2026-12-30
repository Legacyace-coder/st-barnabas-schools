/* Shared St Barnabas loading helpers */
(function(){
  'use strict';
  var reduce=window.matchMedia&&window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  function markImage(img){
    if(!img||img.dataset.sbsLoaderBound)return;
    var holder=img.closest('.gallery-open,.photo-slot,.media-slot,.chapter-media,.film-window')||img.parentElement;
    if(!holder)return;
    img.dataset.sbsLoaderBound='true';
    holder.classList.add('sbs-image-loading');
    if(!holder.querySelector('.sbs-image-indicator')){
      var indicator=document.createElement('span');
      indicator.className='sbs-image-indicator';
      indicator.setAttribute('aria-hidden','true');
      indicator.innerHTML='<span class="sbs-mini-book"></span>';
      holder.appendChild(indicator);
    }
    function done(){holder.classList.remove('sbs-image-loading');holder.classList.add('is-loaded');}
    function failed(){holder.classList.remove('sbs-image-loading');holder.classList.add('is-failed');}
    if(img.complete){if(img.naturalWidth)done();else failed();}
    else{img.addEventListener('load',done,{once:true});img.addEventListener('error',failed,{once:true});}
  }
  function initImages(){document.querySelectorAll('img[loading="lazy"],.gallery-card img,.photo-slot img').forEach(markImage);}
  window.SBSLoaders={
    showInline:function(target,message){
      var node=typeof target==='string'?document.querySelector(target):target;
      if(!node)return function(){};
      var old=node.querySelector(':scope > .sbs-inline-loading');
      if(old)old.remove();
      var status=document.createElement('span');
      status.className='sbs-inline-loading';status.setAttribute('role','status');
      status.innerHTML='<span class="sbs-mini-book" aria-hidden="true"></span><span></span>';
      status.lastElementChild.textContent=message||'Preparing your next chapter…';
      node.appendChild(status);
      return function(){status.remove();};
    },
    refreshImages:initImages
  };
  function boot(){
    initImages();
    if(!document.getElementById('sbsOpeningLoader'))return;
    var overlay=document.getElementById('sbsOpeningLoader');
    var key='sbs-opening-seen-v1',show=false;
    try{show=!sessionStorage.getItem(key);if(show)sessionStorage.setItem(key,'1');}catch(e){show=!window.__sbsOpeningSeen;window.__sbsOpeningSeen=true;}
    if(!show){overlay.remove();return;}
    document.documentElement.classList.add('sbs-loading-active');
    var started=Date.now(),finished=false;
    function finish(){
      if(finished)return;finished=true;
      var wait=Math.max(0,950-(Date.now()-started));
      window.setTimeout(function(){
        overlay.classList.add('is-leaving');
        document.documentElement.classList.remove('sbs-loading-active');
        window.setTimeout(function(){overlay.remove();},800);
      },wait);
    }
    if(document.readyState==='complete')finish();
    else window.addEventListener('load',finish,{once:true});
    window.setTimeout(finish,4500);
  }
  if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',boot,{once:true});else boot();
})();