import{a as g,S as y,i as n}from"./assets/vendor-5YrzWRhu.js";(function(){const r=document.createElement("link").relList;if(r&&r.supports&&r.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))a(e);new MutationObserver(e=>{for(const t of e)if(t.type==="childList")for(const s of t.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&a(s)}).observe(document,{childList:!0,subtree:!0});function o(e){const t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?t.credentials="include":e.crossOrigin==="anonymous"?t.credentials="omit":t.credentials="same-origin",t}function a(e){if(e.ep)return;e.ep=!0;const t=o(e);fetch(e.href,t)}})();const p="https://pixabay.com/api/",h="51706483-b1178684cf0cda85acd7b38c0";function b(i){const r={key:h,q:i,image_type:"photo",orientation:"horizontal",safesearch:!0};return g.get(p,{params:r}).then(o=>o.data)}const c=document.querySelector(".gallery"),u=document.querySelector(".loader");let l=null;function L(i){const r=i.map(({webformatURL:o,largeImageURL:a,tags:e,likes:t,views:s,comments:f,downloads:m})=>`
      <li class="gallery-item">
        <a class="gallery-link" href="${a}">
          <img class="gallery-image" src="${o}" alt="${e}" loading="lazy" />
        </a>
        <ul class="stats">
          <li><b>Likes:</b> ${t}</li>
          <li><b>Views:</b> ${s}</li>
          <li><b>Comments:</b> ${f}</li>
          <li><b>Downloads:</b> ${m}</li>
        </ul>
      </li>
    `).join("");c.insertAdjacentHTML("beforeend",r),l?l.refresh():l=new y(".gallery a",{captionsData:"alt",captionDelay:250})}function w(){c.innerHTML=""}function S(){u.classList.remove("is-hidden")}function q(){u.classList.add("is-hidden")}const d=document.querySelector(".form"),P=d.elements["search-text"];d.addEventListener("submit",async i=>{i.preventDefault();const r=P.value.trim();if(r===""){n.warning({title:"Warning",message:"Please enter a search query!",position:"topRight"});return}w(),S();try{const o=await b(r);o.hits.length===0?n.error({title:"No Results",message:"Sorry, there are no images matching your search query. Please try again!",position:"topRight"}):L(o.hits)}catch(o){n.error({title:"Error",message:"Something went wrong. Please try again later.",position:"topRight"}),console.error(o)}finally{q()}});
//# sourceMappingURL=index.js.map
