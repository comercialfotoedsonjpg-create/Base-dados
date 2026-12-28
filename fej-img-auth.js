(function(){
if(window.fejIA)return;
var Q='Autoriza o estúdio Foto Edson JPG a publicar algumas fotos da sessão, sempre com a criança vestida, nas nossas redes sociais e no site? Responda SIM ou NÃO. As fotos ficam sempre na galeria privada da família.';
var LBL={pendente:'Pendente',sim:'Sim',nao:'Não'},COL={pendente:'#E1CBD7',sim:'#7ee2a8',nao:'#ff8fa3'};
var tab='pode',q='',yr='todos',lim=120;
function C(){return typeof clients!=='undefined'?clients:[]}
function B(){return typeof babies!=='undefined'?babies:[]}
function Y(){return typeof years!=='undefined'?years:[]}
function AG(){return typeof agenda!=='undefined'&&agenda.events?agenda.events:[]}
function h(s){return String(s==null?'':s).replace(/[&<>"]/g,function(c){return{'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]})}
function today(){var d=new Date();return d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2)}
function fmt(d){if(!d)return '';var p=String(d).split('-');return p.length===3?p[2]+'/'+p[1]+'/'+p[0]:d}
function A(o){return (o&&o.imgAuth)||{estado:'pendente'}}
function est(o){var a=A(o);return a.revogacao?'nao':(a.estado||'pendente')}
function can(o){return est(o)==='sim'&&!(o&&o.noPhotos)}
function list(){var r=[];C().forEach(function(c){r.push({k:'c',o:c,id:c.id,name:c.name||'',phone:c.phone,year:c.year})});B().forEach(function(b){r.push({k:'b',o:b,id:b.id,name:(b.name||'')+(b.mae?' (mãe '+b.mae+')':''),phone:b.phone,year:b.year})});return r}
function get(k,id){var a=k==='b'?B():C();for(var i=0;i<a.length;i++)if(a[i].id==id)return a[i]}
function isChild(e,ev){if(e.k==='b')return true;if(ev&&(ev.babyId||ev.type==='mesversario'||ev.type==='natal'))return true;var a=A(e.o);if((a.criancas||'').trim())return true;return /beb|mesv|natal|crian/i.test((e.o.style||'')+' '+(e.o.notes||''))}
function byName(n){n=(n||'').toLowerCase().trim();if(!n)return null;var p=null;try{p=parseBabySession(n)}catch(x){}var bs=B(),cs=C(),i;
if(p&&p.mae){for(i=0;i<bs.length;i++)if((bs[i].mae||'').toLowerCase().trim()===p.mae.toLowerCase().trim())return{k:'b',o:bs[i],id:bs[i].id}}
for(i=0;i<cs.length;i++)if((cs[i].name||'').toLowerCase().trim()===n)return{k:'c',o:cs[i],id:cs[i].id};
for(i=0;i<bs.length;i++)if((bs[i].name||'').toLowerCase().trim()===n||(bs[i].mae||'').toLowerCase().trim()===n)return{k:'b',o:bs[i],id:bs[i].id};return null}
function resolve(ev){var o;if(ev.babyId){o=get('b',ev.babyId);if(o)return{k:'b',o:o,id:o.id}}if(ev.clientId){o=get('c',ev.clientId);if(o)return{k:'c',o:o,id:o.id}}return byName(ev.title)}
function alerts(){var t=today(),d=new Date();d.setDate(d.getDate()+30);var lim30=d.getFullYear()+'-'+('0'+(d.getMonth()+1)).slice(-2)+'-'+('0'+d.getDate()).slice(-2),r=[];
AG().forEach(function(ev){if(!ev.date||ev.date<t||ev.date>lim30||ev.status==='desistiu')return;var e=resolve(ev);if(!e||!isChild(e,ev))return;if(est(e.o)!=='pendente')return;r.push({ev:ev,e:e})});
r.sort(function(a,b){return (a.ev.date+(a.ev.time||'')).localeCompare(b.ev.date+(b.ev.time||''))});return r}
function toastM(m){try{toast(m)}catch(x){alert(m)}}
function css(){if(document.getElementById('fej-ia-css'))return;var s=document.createElement('style');s.id='fej-ia-css';s.textContent=
'.fej-ia-ov{position:fixed;inset:0;z-index:9000;background:rgba(10,20,32,.78);backdrop-filter:blur(8px);display:flex;align-items:flex-start;justify-content:center;padding:4vh 12px;overflow:auto}'+
'.fej-ia-box{width:min(920px,100%);background:linear-gradient(160deg,rgba(38,66,90,.96),rgba(15,31,46,.98));border:1px solid rgba(225,203,215,.25);border-radius:18px;padding:18px;color:#eef3f8;box-shadow:0 20px 60px rgba(0,0,0,.45);font-family:inherit}'+
'.fej-ia-box h3{margin:0 0 4px;font-size:18px}.fej-ia-sub{color:#9fb4c8;font-size:12px;margin-bottom:12px}'+
'.fej-ia-tabs{display:flex;gap:6px;flex-wrap:wrap;margin:10px 0}.fej-ia-tab{border:1px solid rgba(225,203,215,.3);background:transparent;color:#E1CBD7;border-radius:999px;padding:6px 12px;font-size:12px;cursor:pointer}.fej-ia-tab.on{background:#C38EB4;color:#0F1F2E;border-color:#C38EB4;font-weight:600}'+
'.fej-ia-bar{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}.fej-ia-bar input,.fej-ia-bar select,.fej-ia-f input,.fej-ia-f select,.fej-ia-f textarea{background:rgba(15,31,46,.7);border:1px solid rgba(134,168,207,.35);color:#eef3f8;border-radius:8px;padding:7px 9px;font-size:13px;font-family:inherit}'+
'.fej-ia-row{display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap;padding:9px 10px;border:1px solid rgba(134,168,207,.18);border-radius:10px;margin-bottom:6px;background:rgba(255,255,255,.03)}'+
'.fej-ia-n{font-weight:600;font-size:13px}.fej-ia-m{font-size:11px;color:#9fb4c8}.fej-ia-chip{display:inline-block;border-radius:999px;padding:2px 9px;font-size:11px;font-weight:600;color:#0F1F2E}'+
'.fej-ia-b{border:1px solid rgba(134,168,207,.4);background:rgba(134,168,207,.12);color:#cfe0f1;border-radius:8px;padding:5px 10px;font-size:12px;cursor:pointer}.fej-ia-b.p{background:#C38EB4;border-color:#C38EB4;color:#0F1F2E;font-weight:600}'+
'.fej-ia-f{display:grid;grid-template-columns:1fr 1fr;gap:10px}.fej-ia-f label{display:block;font-size:11px;color:#9fb4c8;margin-bottom:3px}.fej-ia-f .w{grid-column:1/-1}.fej-ia-f input,.fej-ia-f select,.fej-ia-f textarea{width:100%;box-sizing:border-box}'+
'.fej-ia-warn{background:rgba(255,143,163,.14);border:1px solid rgba(255,143,163,.5);border-radius:10px;padding:8px 10px;font-size:12px;margin:8px 0;color:#ffd3dc}'+
'#fej-ia-alert{margin:0 0 12px;background:rgba(255,143,163,.14);border:1px solid rgba(255,143,163,.5);border-radius:12px;padding:9px 12px;font-size:13px;color:#ffd3dc;display:flex;gap:10px;align-items:center;justify-content:space-between;flex-wrap:wrap}'+
'.fej-ia-btn{margin-left:4px}@media(max-width:600px){.fej-ia-f{grid-template-columns:1fr}}';
document.head.appendChild(s)}
function close(){var o=document.getElementById('fej-ia-ov');if(o)o.remove()}
function shell(inner){close();var o=document.createElement('div');o.id='fej-ia-ov';o.className='fej-ia-ov';o.innerHTML='<div class="fej-ia-box">'+inner+'</div>';o.addEventListener('mousedown',function(ev){if(ev.target===o)close()});document.body.appendChild(o)}
function rows(){var L=list().filter(function(e){if(yr!=='todos'&&String(e.year)!==yr)return false;if(q&&e.name.toLowerCase().indexOf(q)<0)return false;var s=est(e.o);
if(tab==='pode')return can(e.o);if(tab==='pend')return s==='pendente';if(tab==='nao')return s==='nao'||(A(e.o).revogacao);return true});
L.sort(function(a,b){return a.name.localeCompare(b.name)});return L}
function ask(e){var n=waN?waN(e.phone):'';if(!n){toastM('Sem número WhatsApp');return}var f=(e.o.mae||e.name||'').split(' ')[0];window.open('https://wa.me/'+n+'?text='+encodeURIComponent('Olá '+f+'! '+Q),'_blank')}
function panel(){css();var ys=['todos'].concat(Y().slice().sort().reverse().map(String));var a=alerts();
var cnt={pode:0,pend:0,nao:0};list().forEach(function(e){var s=est(e.o);if(can(e.o))cnt.pode++;if(s==='pendente')cnt.pend++;if(s==='nao')cnt.nao++});
var L=rows(),sh=L.slice(0,lim);
var html='<div style="display:flex;justify-content:space-between;align-items:flex-start;gap:10px"><div><h3>Autorização de imagem</h3><div class="fej-ia-sub">Só se publica foto de criança quando a ficha diz Sim. Quem marca a sessão pede e regista; o Edson aprova as publicações.</div></div><button class="fej-ia-b" onclick="fejIA.close()">Fechar</button></div>'+
'<div class="fej-ia-tabs">'+[['pode','Pode publicar ('+cnt.pode+')'],['pend','Pendentes ('+cnt.pend+')'],['nao','Não / revogadas ('+cnt.nao+')'],['alert','Alertas ('+a.length+')'],['todos','Todas']].map(function(t){return '<button class="fej-ia-tab'+(tab===t[0]?' on':'')+'" onclick="fejIA.tab(\''+t[0]+'\')">'+t[1]+'</button>'}).join('')+'</div>';
if(tab==='alert'){html+=a.length?a.map(function(x){return '<div class="fej-ia-row"><div><div class="fej-ia-n">'+h(x.ev.title||x.e.o.name)+'</div><div class="fej-ia-m">'+fmt(x.ev.date)+' '+h(x.ev.time||'')+' · autorização ainda Pendente</div></div><div><button class="fej-ia-b" onclick="fejIA.ask(\''+x.e.k+'\','+x.e.id+')">Pedir no WhatsApp</button> <button class="fej-ia-b p" onclick="fejIA.open(\''+x.e.k+'\','+x.e.id+')">Registar</button></div></div>'}).join(''):'<div class="fej-ia-sub">Sem alertas: nenhuma sessão com criança nos próximos 30 dias com ficha Pendente.</div>'}
else{html+='<div class="fej-ia-bar"><input id="fej-ia-q" placeholder="Pesquisar nome" value="'+h(q)+'" oninput="fejIA.search(this.value)"><select onchange="fejIA.year(this.value)">'+ys.map(function(y){return '<option value="'+y+'"'+(y===yr?' selected':'')+'>'+(y==='todos'?'Todos os anos':y)+'</option>'}).join('')+'</select></div>';
html+=sh.map(function(e){var s=est(e.o),x=A(e.o);var extra=s==='sim'?'Autorizou: '+h(x.quem||'—')+' · '+fmt(x.data)+(x.canal?' · '+h(x.canal):''):(x.revogacao?'Revogada em '+fmt(x.revogacao)+' · retirar das redes até '+fmt(plus2(x.revogacao)):'');
return '<div class="fej-ia-row"><div><div class="fej-ia-n">'+h(e.name)+' <span class="fej-ia-chip" style="background:'+COL[s]+'">'+LBL[s]+'</span>'+(e.o.noPhotos?' <span class="fej-ia-chip" style="background:#ff8fa3">Não postar</span>':'')+'</div><div class="fej-ia-m">'+(e.k==='b'?'Campanha de bebés':'Cliente')+(e.year?' · '+e.year:'')+(extra?' · '+extra:'')+'</div></div><div>'+(s==='pendente'?'<button class="fej-ia-b" onclick="fejIA.ask(\''+e.k+'\','+e.id+')">Pedir no WhatsApp</button> ':'')+'<button class="fej-ia-b p" onclick="fejIA.open(\''+e.k+'\','+e.id+')">'+(s==='pendente'?'Registar':'Editar')+'</button></div></div>'}).join('')||'<div class="fej-ia-sub">Nada nesta lista.</div>';
if(L.length>lim)html+='<button class="fej-ia-b" onclick="fejIA.more()">Mostrar mais ('+(L.length-lim)+')</button>'}
var o=document.getElementById('fej-ia-ov');if(o){var st=o.scrollTop;shell(html);document.getElementById('fej-ia-ov').scrollTop=st}else shell(html)}
function plus2(d){var p=new Date(d+'T12:00:00');p.setDate(p.getDate()+2);return p.getFullYear()+'-'+('0'+(p.getMonth()+1)).slice(-2)+'-'+('0'+p.getDate()).slice(-2)}
function openForm(k,id){css();var o=get(k,id);if(!o)return;var a=A(o),nm=k==='b'?((o.name||'')+(o.mae?' (mãe '+o.mae+')':'')):(o.name||'');
var html='<div style="display:flex;justify-content:space-between;gap:10px"><div><h3>Autorização de imagem</h3><div class="fej-ia-sub">'+h(nm)+'</div></div><button class="fej-ia-b" onclick="fejIA.close()">Fechar</button></div>'+
(o.noPhotos?'<div class="fej-ia-warn">Esta ficha tem "Não postar fotos". Mesmo com Sim, nada se publica até esse aviso ser retirado.</div>':'')+
(a.revogacao?'<div class="fej-ia-warn">Autorização revogada em '+fmt(a.revogacao)+'. Retirar as publicações das redes até '+fmt(plus2(a.revogacao))+' (48 horas).</div>':'')+
'<div class="fej-ia-f">'+
'<div><label>Autorização de imagem</label><select id="ia-estado"><option value="pendente">Pendente</option><option value="sim">Sim</option><option value="nao">Não</option></select></div>'+
'<div><label>Data da autorização</label><input type="date" id="ia-data" value="'+h(a.data||'')+'"></div>'+
'<div><label>Quem autorizou (mãe, pai ou quem tem a guarda)</label><input id="ia-quem" value="'+h(a.quem||'')+'"></div>'+
'<div><label>Canal</label><select id="ia-canal"><option value="">—</option><option>WhatsApp</option><option>Site</option><option>Papel</option></select></div>'+
'<div class="w"><label>Nome da criança (uma linha por criança)</label><textarea id="ia-criancas" rows="2">'+h(a.criancas||(k==='b'?(o.name||''):''))+'</textarea></div>'+
'<div class="w"><label>Prova (link do print da conversa ou da foto do papel assinado, por exemplo do Google Drive)</label><input id="ia-prova" value="'+h(a.prova||'')+'"></div>'+
'<div class="w"><label>Observações (ex.: só fotos sem rosto)</label><textarea id="ia-obs" rows="2">'+h(a.obs||'')+'</textarea></div>'+
'<div><label>Data de revogação (se os pais retirarem a autorização)</label><input type="date" id="ia-rev" value="'+h(a.revogacao||'')+'"></div>'+
'</div><div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:14px"><button class="fej-ia-b p" onclick="fejIA.save(\''+k+'\','+id+')">Guardar</button><button class="fej-ia-b" onclick="fejIA.ask(\''+k+'\','+id+')">Pedir no WhatsApp</button><button class="fej-ia-b" onclick="fejIA.copy()">Copiar pergunta</button></div>';
shell(html);document.getElementById('ia-estado').value=a.estado||'pendente';document.getElementById('ia-canal').value=a.canal||''}
function saveForm(k,id){var o=get(k,id);if(!o)return;var g=function(i){return document.getElementById(i).value.trim()},old=A(o),n={estado:g('ia-estado'),data:g('ia-data'),quem:g('ia-quem'),canal:g('ia-canal'),criancas:g('ia-criancas'),prova:g('ia-prova'),obs:g('ia-obs'),revogacao:g('ia-rev')};
if(n.estado==='sim'&&!n.revogacao){if(!n.quem||!n.canal){toastM('Para Sim: preenche Quem autorizou e o Canal');return}if(!n.data)n.data=today()}
if(n.estado==='nao'&&old.estado==='sim'&&!n.revogacao){n.revogacao=today();toastM('Revogação registada hoje. Retirar das redes em 48 horas.')}
if(n.revogacao){n.estado='nao'}
if(n.estado!=='sim'&&n.estado!=='nao')n.revogacao='';
n.log=(old.log||[]).concat([{ts:Date.now(),estado:n.estado,quem:n.quem,canal:n.canal}]).slice(-20);o.imgAuth=n;o.updatedAt=Date.now();
try{save()}catch(x){}try{renderCurrent()}catch(x){}toastM('Autorização guardada');close();decorate();banner()}
function sidebar(){var sb=document.querySelector('aside.sidebar');if(!sb||sb.querySelector('.fej-ia-nav'))return;var leads=[].slice.call(sb.querySelectorAll('button.nav-item')).filter(function(b){return /leads/.test(b.getAttribute('onclick')||'')})[0];var par=leads?leads.parentNode:sb.querySelector('.nav,nav');if(!par)return;
function mk(t,label,ic){var b=document.createElement('button');b.className='nav-item fej-ia-nav';b.innerHTML='<i class="ti '+ic+' ni-icon" aria-hidden="true"></i><span>'+label+'</span>';b.onclick=function(){tab=t;q='';lim=120;panel()};return b}
var a=mk('pode','Pode publicar','ti-circle-check'),b=mk('pend','Imagem pendente','ti-hourglass');var ref=leads?leads.nextSibling:null;par.insertBefore(a,ref);par.insertBefore(b,ref)}
function decorate(){var btns=document.querySelectorAll('button[onclick^="openPhotoMsg("],button[onclick^="openBabyPhotoMsg("]');for(var i=0;i<btns.length;i++){var bt=btns[i],oc=bt.getAttribute('onclick'),m=oc.match(/\((\d+)\)/);if(!m)continue;var k=/Baby/.test(oc)?'b':'c',o=get(k,m[1]);if(!o)continue;var s=est(o),nx=bt.nextElementSibling;var lab='Imagem: '+LBL[s];
if(nx&&nx.classList.contains('fej-ia-btn')){if(nx.textContent!==lab){nx.textContent=lab}nx.style.color=COL[s];continue}
var nb=document.createElement('button');nb.className='btn btn-ghost btn-xs fej-ia-btn';nb.title='Autorização de imagem';nb.textContent=lab;nb.style.color=COL[s];nb.setAttribute('data-k',k);nb.setAttribute('data-id',m[1]);nb.onclick=function(ev){ev.stopPropagation();openForm(this.getAttribute('data-k'),this.getAttribute('data-id'))};bt.parentNode.insertBefore(nb,bt.nextSibling)}}
function banner(){var m=document.querySelector('main.main');if(!m)return;var a=alerts(),b=document.getElementById('fej-ia-alert');if(!a.length){if(b)b.remove();return}
var t='Atenção: '+a.length+' sessão(ões) com criança nos próximos 30 dias com autorização de imagem ainda Pendente.';if(!b){b=document.createElement('div');b.id='fej-ia-alert';b.innerHTML='<span></span><button class="fej-ia-b p">Ver e pedir</button>';b.lastChild.onclick=function(){tab='alert';panel()};m.insertBefore(b,m.firstChild)}if(b.firstChild.textContent!==t)b.firstChild.textContent=t}
var tmr;function tick(){clearTimeout(tmr);tmr=setTimeout(function(){try{sidebar();decorate();banner()}catch(x){}},250)}
var ob=new MutationObserver(tick);ob.observe(document.body,{childList:true,subtree:true});
var ob0=window.buildSessionMsg;if(typeof ob0==='function'){window.buildSessionMsg=function(action,name){var m=ob0.apply(this,arguments);try{if(action==='confirm'){var e=byName(name);if(e&&isChild(e)&&!can(e.o)&&est(e.o)!=='nao')m+='\n\n'+Q}}catch(x){}return m}}
window.fejIA={open:openForm,save:saveForm,close:close,ask:function(k,id){var o=get(k,id);if(!o)return;ask({k:k,o:o,name:o.name,phone:o.phone})},copy:function(){try{navigator.clipboard.writeText(Q);toastM('Pergunta copiada')}catch(x){}},tab:function(t){tab=t;lim=120;panel()},search:function(v){q=(v||'').toLowerCase();lim=120;var f=document.getElementById('fej-ia-q');panel();f=document.getElementById('fej-ia-q');if(f){f.focus();f.setSelectionRange(f.value.length,f.value.length)}},year:function(v){yr=v;lim=120;panel()},more:function(){lim+=200;panel()},can:can,est:est,Q:Q};
tick();
})();
