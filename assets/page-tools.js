/* 킷랩(KitLab) — 페이지 공유 버튼 (K-112 P0, 2026-12-07)
 * [data-share-page] 버튼: 휴대폰처럼 공유 창이 있는 기기에서는 공유 창을 열고,
 * 없으면 이 페이지 주소를 클립보드에 복사합니다. 입력값·개인정보는 담지 않습니다
 * (주소에서 ?·# 뒤는 빼고 페이지 주소만 공유).
 * GA4에는 share_page(방법: native/copy) 이벤트만 보냅니다. gtag가 없으면 보내지 않습니다.
 */
(function(){
  function pageUrl(){ return location.origin + location.pathname; }
  function track(method){
    if (typeof window.gtag === 'function') {
      window.gtag('event', 'share_page', { method: method, page_path: location.pathname });
    }
  }
  function fallbackCopy(text){
    var ta = document.createElement('textarea');
    ta.value = text; ta.setAttribute('readonly', ''); ta.style.position = 'fixed'; ta.style.top = '-1000px';
    document.body.appendChild(ta); ta.select();
    var ok = false; try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta); return ok;
  }
  function done(btn, msg){
    var box = btn.parentNode.querySelector('.share-done');
    if (!box) { box = document.createElement('span'); box.className = 'share-done'; box.setAttribute('role', 'status'); btn.parentNode.appendChild(box); }
    box.textContent = msg;
    clearTimeout(btn._t); btn._t = setTimeout(function(){ box.textContent = ''; }, 3000);
  }
  document.addEventListener('click', function(ev){
    var btn = ev.target.closest ? ev.target.closest('[data-share-page]') : null;
    if (!btn) return;
    var url = pageUrl();
    var title = document.title;
    if (navigator.share && window.matchMedia && window.matchMedia('(pointer:coarse)').matches) {
      navigator.share({ title: title, url: url }).then(function(){ track('native'); }).catch(function(){});
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(url).then(function(){ done(btn, '링크를 복사했습니다'); track('copy'); },
        function(){ if (fallbackCopy(url)) { done(btn, '링크를 복사했습니다'); track('copy'); } else { done(btn, '주소창의 링크를 복사해 주세요'); } });
    } else if (fallbackCopy(url)) { done(btn, '링크를 복사했습니다'); track('copy'); }
    else { done(btn, '주소창의 링크를 복사해 주세요'); }
  });
})();
