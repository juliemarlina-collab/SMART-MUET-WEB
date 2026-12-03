const MUET_SESSION='smart-muet-web-session-v23';
function muetSession(){try{const s=JSON.parse(sessionStorage.getItem(MUET_SESSION));return s&&s.id&&s.code&&Date.now()<s.expires?s:null}catch{return null}}
function muetKey(k){const s=muetSession();return k+'::'+(s?s.id:'signed-out')}
function muetGuard(){if(!muetSession()){document.documentElement.style.visibility='hidden';location.replace('full-test-drill-01.html?v=23');return false}return true}
