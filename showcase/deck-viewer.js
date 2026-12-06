// Render the document ourselves; browser PDF/download preferences do not apply.
export function mountDeck(container,src,name){
  let disposed=false,loadingTask=null,pdf=null,renderTask=null,pageNumber=1,zoom=1,serial=0,resizeTimer;
  const abort=new AbortController();
  const root=document.createElement('section');root.className='deck-viewer';root.setAttribute('aria-label',`Paparan ${name}`);
  root.innerHTML='<div class="deck-stage" aria-busy="true"><p class="deck-message" role="status">Memuat slide…</p><div class="deck-sheet"></div></div><div class="deck-controls"><div class="deck-pagination"><button class="deck-prev" aria-label="Slide sebelumnya">←</button><span class="deck-count" role="status">— / —</span><button class="deck-next" aria-label="Slide berikutnya">→</button></div><div class="deck-zoom"><button class="deck-minus" aria-label="Perkecil slide">−</button><span class="deck-scale">100%</span><button class="deck-plus" aria-label="Perbesar slide">+</button><button class="deck-fullscreen" aria-label="Layar penuh" title="Layar penuh">⛶</button></div></div><p class="deck-readable sr-only"></p>';
  container.append(root);
  const q=s=>root.querySelector(s),stage=q('.deck-stage'),sheet=q('.deck-sheet'),message=q('.deck-message');
  function controls(){q('.deck-prev').disabled=!pdf||pageNumber<=1;q('.deck-next').disabled=!pdf||pageNumber>=pdf.numPages;q('.deck-minus').disabled=!pdf||zoom<=1;q('.deck-plus').disabled=!pdf||zoom>=2;q('.deck-count').textContent=pdf?`${pageNumber} / ${pdf.numPages}`:'— / —';q('.deck-scale').textContent=`${Math.round(zoom*100)}%`;}
  function failure(){stage.setAttribute('aria-busy','false');message.hidden=false;message.replaceChildren(document.createTextNode('Slide belum berhasil dimuat. '));const retry=document.createElement('button');retry.textContent='Coba lagi';retry.onclick=()=>pdf?draw():load();message.append(retry);}
  async function draw(){
    if(!pdf||disposed)return;
    const ticket=++serial;renderTask?.cancel();stage.setAttribute('aria-busy','true');message.textContent='Memuat slide…';message.hidden=false;controls();
    try{
      const page=await pdf.getPage(pageNumber);if(disposed||ticket!==serial)return;
      const base=page.getViewport({scale:1}),availableWidth=Math.max(100,stage.clientWidth-32),availableHeight=Math.max(100,stage.clientHeight-24);
      const scale=Math.min(availableWidth/base.width,availableHeight/base.height)*zoom,viewport=page.getViewport({scale});
      const canvas=document.createElement('canvas'),density=Math.min(devicePixelRatio||1,2);
      canvas.width=Math.ceil(viewport.width*density);canvas.height=Math.ceil(viewport.height*density);canvas.style.width=`${viewport.width}px`;canvas.style.height=`${viewport.height}px`;canvas.setAttribute('role','img');canvas.setAttribute('aria-label',`${name}, slide ${pageNumber} dari ${pdf.numPages}`);
      renderTask=page.render({canvasContext:canvas.getContext('2d'),viewport,transform:density===1?null:[density,0,0,density,0,0]});
      await renderTask.promise;if(disposed||ticket!==serial)return;
      sheet.replaceChildren(canvas);message.hidden=true;stage.setAttribute('aria-busy','false');root.dataset.page=String(pageNumber);
      const text=await page.getTextContent();if(!disposed&&ticket===serial)q('.deck-readable').textContent=text.items.map(item=>item.str||'').join(' ');
    }catch(error){if(!disposed&&ticket===serial&&error.name!=='RenderingCancelledException'){console.warn('Slide render failed:',error);failure();}}
  }
  async function load(){
    try{
      message.textContent='Memuat slide…';stage.setAttribute('aria-busy','true');
      const lib=await import('./vendor/pdfjs/pdf.js');if(disposed)return;
      const base=new URL('./vendor/pdfjs/',import.meta.url);
      lib.GlobalWorkerOptions.workerSrc=new URL('pdf.worker.js',base).href;
      const filename=new URL(src,document.baseURI).pathname.split('/').pop().replace(/\.pdf$/,'.json');
      const response=await fetch(new URL('./assets/deck-data/'+filename,import.meta.url),{signal:abort.signal});
      if(!response.ok||response.status===204)throw Error('Document data unavailable');
      const payload=await response.json();if(disposed)return;
      if(payload.encoding!=='gzip-base64')throw Error('Unsupported document data');
      const binary=atob(payload.data),compressed=new Uint8Array(binary.length);
      for(let i=0;i<binary.length;i++)compressed[i]=binary.charCodeAt(i);
      const stream=new Blob([compressed]).stream().pipeThrough(new DecompressionStream('gzip'));
      const data=new Uint8Array(await new Response(stream).arrayBuffer());if(disposed)return;
      loadingTask=lib.getDocument({data,cMapUrl:new URL('cmaps/',base).href,cMapPacked:true,standardFontDataUrl:new URL('standard_fonts/',base).href,wasmUrl:new URL('wasm/',base).href});
      pdf=await loadingTask.promise;if(disposed)return;controls();await draw();
    }catch(error){if(!disposed){console.warn('Deck load failed:',error);failure();}}
  }
  function navigate(delta){if(!pdf)return;const next=Math.max(1,Math.min(pdf.numPages,pageNumber+delta));if(next!==pageNumber){pageNumber=next;draw();}}
  q('.deck-prev').onclick=()=>navigate(-1);q('.deck-next').onclick=()=>navigate(1);
  q('.deck-minus').onclick=()=>{zoom=Math.max(1,zoom-.25);draw();};q('.deck-plus').onclick=()=>{zoom=Math.min(2,zoom+.25);draw();};
  q('.deck-fullscreen').onclick=async()=>{try{if(document.fullscreenElement===root)await document.exitFullscreen();else await root.requestFullscreen();}catch{q('.deck-fullscreen').title='Layar penuh tidak tersedia di browser ini';}};
  root.addEventListener('keydown',event=>{if(event.key==='ArrowLeft'||event.key==='ArrowRight'){event.preventDefault();navigate(event.key==='ArrowLeft'?-1:1);}});
  const resize=new ResizeObserver(()=>{clearTimeout(resizeTimer);resizeTimer=setTimeout(()=>draw(),140);});resize.observe(stage);
  controls();load();
  return ()=>{disposed=true;serial++;abort.abort();clearTimeout(resizeTimer);resize.disconnect();renderTask?.cancel();if(loadingTask)Promise.resolve(loadingTask.destroy()).catch(()=>{});};
}
