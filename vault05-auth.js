// Student details only: no identity authentication. Session-scoped practice data.
const MUET_SESSION='smart-muet-web-session-v24';
function muetSession(){try{const s=JSON.parse(sessionStorage.getItem(MUET_SESSION));return s&&s.id&&s.name&&s.attemptId?s:null}catch{return null}}
function muetKey(k){const s=muetSession();return k+'::v24::'+(s?s.attemptId:'no-session')}
function muetGuard(){if(!muetSession()){document.documentElement.style.visibility='hidden';location.replace('full-test-drill-01.html?v=24');return false}return true}
function muetDetails(name,id){name=String(name||'').normalize('NFC').trim().replace(/\s+/g,' ');id=String(id||'').trim().toUpperCase();if(name.length<2||name.length>120||!/^\p{L}[\p{L}\p{M} .'’@\/-]*$/u.test(name)||!/[\p{L}]{2}|[\p{L}] [\p{L}]/u.test(name))throw Error('Enter a valid full name.');if(!/^[A-Z0-9][A-Z0-9_/-]{2,39}$/.test(id))throw Error('Enter a valid registration number (3–40 characters).');return {name,id}}
