/* Adds small, consistent storybook accents using Tabler's MIT icon font. */
(()=>{
 const sets=[
  ['ti-sparkles','ti-leaf'],['ti-book-2','ti-sun'],['ti-flower','ti-cloud'],
  ['ti-pencil','ti-star'],['ti-butterfly','ti-heart'],['ti-school','ti-moon-stars'],
  ['ti-seedling','ti-palette'],['ti-backpack','ti-sparkles']
 ];
 const icon=(name,cls='')=>{const el=document.createElement('i');el.className='ti '+name+(cls?' '+cls:'');el.setAttribute('aria-hidden','true');return el};
 document.querySelectorAll('.tile .icon,.portal-card .icon').forEach((slot,i)=>{
   if(!slot.querySelector('svg,.ti')){slot.append(icon(sets[i%sets.length][0]));}
 });
 document.querySelectorAll('.slot-mark').forEach(el=>{
   if(!el.querySelector('.ti')){el.textContent='';el.append(icon('ti-play','storybook-play-icon'));}
 });
 document.querySelectorAll('.hero-stamp').forEach(el=>{
   if(!el.querySelector('.storybook-stamp-icon')){const badge=icon('ti-sparkles','storybook-stamp-icon');badge.style.fontSize='1.1em';el.prepend(badge);}
 });
 document.querySelectorAll('main>section,.hero,.page-hero').forEach((section,i)=>{
   if(section.dataset.storybookDecorated==='true')return;
   section.dataset.storybookDecorated='true';
   section.style.position ||= 'relative';
   section.style.isolation ||= 'isolate';
   const pair=sets[(i+2)%sets.length];
   const a=document.createElement('span');a.className='storybook-float storybook-float--one';a.append(icon(pair[0]));a.setAttribute('aria-hidden','true');
   const b=document.createElement('span');b.className='storybook-float storybook-float--two';b.append(icon(pair[1]));b.setAttribute('aria-hidden','true');
   section.append(a,b);
 });
})();
