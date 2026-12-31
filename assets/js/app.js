(()=>{const $=s=>document.querySelector(s),T=$('#toast'),N='+964 780 619 7698';let tm;
const toast=m=>{T.textContent=m;T.classList.add('on');clearTimeout(tm);tm=setTimeout(()=>T.classList.remove('on'),2200)};
$('#copy').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText(N)}catch{const r=document.createRange();r.selectNode(b.parentNode.querySelector('i'));getSelection().removeAllRanges();getSelection().addRange(r);document.execCommand('copy')}
b.classList.add('done');navigator.vibrate&&navigator.vibrate(12);toast('تم نسخ الرقم · Number copied');setTimeout(()=>b.classList.remove('done'),1800)};
$('#vcf').onclick=()=>{const v='BEGIN:VCARD\r\nVERSION:3.0\r\nFN:تركي منيف (Turki Munif)\r\nN:تركي منيف;;;;\r\nTEL;TYPE=CELL:+9647806197698\r\nURL:https://www.instagram.com/li.sx_\r\nEND:VCARD';
const a=document.createElement('a');a.href=URL.createObjectURL(new Blob([v],{type:'text/vcard'}));a.download='turki-munif.vcf';a.click();setTimeout(()=>URL.revokeObjectURL(a.href),1e3);toast('تم حفظ جهة الاتصال · Contact saved')};
$('#share').onclick=async()=>{const d={title:'تركي منيف | Turki Munif',url:location.href};if(navigator.share){try{await navigator.share(d)}catch{}}else{await navigator.clipboard.writeText(d.url);toast('تم نسخ الرابط · Link copied')}};
$('#theme').onclick=()=>{const r=document.documentElement,d=(r.dataset.theme||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'))==='dark'?'light':'dark';r.dataset.theme=d;try{localStorage.setItem('theme',d)}catch{}}})();
