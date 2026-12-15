/* v0.4 visual laboratory. The geometry is illustrative; legal content stays in knowledge.json. */
window.ZhkhVisual=(()=>{
'use strict';
const E=s=>String(s??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const C={ink:'#16323d',muted:'#607581',line:'#c0d3d8',blue:'#1686a0',pale:'#ccecf2',orange:'#e97821',warm:'#ffdfb5',green:'#34846b',white:'#fff',gray:'#e3e9e9',red:'#b34337'};
const N={
repair:['roof','Ремонт конструкции','Локальный участок','Вся конструкция'],
roads:['yard','Граница обслуживания','Дорога дома','Внешний проезд'],
ice:['roof','Источник наледи','Общая крыша','Козырёк квартиры'],
'cap-who':['moneyflow','Обязанность по взносам','Собственник','Наниматель'],
'cap-rate':['money','Взнос на капремонт','Минимальная ставка','Повышенная ставка'],
property:['house','Функциональная связь','Несколько помещений','Одно помещение'],
'property-list':['document','Закон и перечень','Включён в перечень','Не включён'],
share:['share','Доля в доме','Площадь по документам','Площадь не уточнена'],
inside:['pipes','Что находится в квартире','Общий стояк','Личное оборудование'],
outside:['house','Пространство дома','Общая конструкция','Отдельное помещение'],
land:['yard','Участок МКД','Граница установлена','Граница неизвестна'],
networks:['pipes','Граница инженерной сети','До границы','После границы'],
storage:['room','Колясочная','Общее пользование','Занято одним лицом'],
balcony:['balcony','Изменение фасада','Есть влияние','Не установлено'],
notice:['time','Шкала уведомления','До собрания','После собрания'],
votes:['votes','Распределение голосов','Большинство участников','Две трети всех'],
challenge:['document','Проверка решения','Нарушение процедуры','Несогласие'],
management:['flow','Модель управления','Управляющая организация','ТСЖ / напрямую'],
contract:['document','Основание договора','Решение ОСС','Конкурс / иное'],
scope:['room','Содержание дома','Минимальный перечень','Дополнительная работа'],
fee:['money','Плата за содержание','Ставка утверждена','Решение не установлено'],
bill:['bill','Разбор квитанции','Коммунальные услуги','Содержание / капремонт'],
heating:['heat','Путь тепла и учёт','Есть ОДПУ','Нет / неизвестно'],
leak:['leak','Локализация аварии','Общая сеть','Личное оборудование'],
direct:['flow','Договорная цепочка','Решение ОСС','Иное основание'],
resources:['flow','Путь коммунального ресурса','УО / ТСЖ','Непосредственное'],
seal:['meter','Состояние пломбы','Первичный ввод','Повторная пломбировка'],
odp:['meter','Общедомовой учёт','Вода / тепло','Электроэнергия']
};
const R=(x,y,w,h,f=C.white,st=C.line,rx=8)=>'<rect x="'+x+'" y="'+y+'" width="'+w+'" height="'+h+'" rx="'+rx+'" fill="'+f+'" stroke="'+st+'" stroke-width="1.4"/>';
const T=(x,y,s,sz=17,f=C.ink,a='middle',bold=false)=>'<text x="'+x+'" y="'+y+'" font-size="'+sz+'" fill="'+f+'" text-anchor="'+a+'"'+(bold?' font-weight="700"':'')+'>'+E(s)+'</text>';
const L=(d,c=C.blue,w=4,dash='')=>'<path d="'+d+'" fill="none" stroke="'+c+'" stroke-width="'+w+'" stroke-linecap="round" stroke-linejoin="round"'+(dash?' stroke-dasharray="'+dash+'"':'')+'/>';
const O=(x,y,r,f,st='none')=>'<circle cx="'+x+'" cy="'+y+'" r="'+r+'" fill="'+f+'" stroke="'+st+'" stroke-width="2"/>';
const A=(x,y,r,f)=>'<path d="M'+x+' '+(y-r)+' L'+(x+r)+' '+y+' L'+x+' '+(y+r)+' L'+(x-r)+' '+y+'Z" fill="'+f+'"/>';
const chip=(x,y,w,s,f=C.white)=>R(x,y,w,32,f,'none',16)+T(x+w/2,y+21,s,14);
const box=(x,y,w,h,s,f=C.white)=>R(x,y,w,h,f)+T(x+w/2,y+h/2+5,s,17,C.ink,'middle',true);
const hit=(i,s,label)=>'<g data-vchoice="'+i+'" tabindex="0" role="button" aria-label="'+E(label)+'" class="v-hit">'+s+'</g>';
const pct=(x)=>Math.max(0,Math.min(100,x));
const rub=n=>n.toLocaleString('ru-RU',{maximumFractionDigits:2})+' ₽';
const num=(v,k,def)=>Number.isFinite(+v[k])&&v[k]!==''?+v[k]:def;
function svg(x,st){const [kind,title,a,b]=N[x.id];const k=st.choice,v=st.numbers||{};const h0=k===0?C.warm:C.white,h1=k===1?C.warm:C.white;let s='',note='Выберите область схемы: она изменит обстоятельства и предварительный ответ.';
const label=(i,xx,yy,w)=>hit(i,chip(xx,yy,w,i?a===b?b:b:a,i===0?h0:h1),i?b:a);
function house(){
let d=R(124,68,450,184,C.white,C.ink,4)+L('M104 70L350 22L594 70',C.ink,9);
for(let i=0;i<3;i++){for(let j=0;j<3;j++){let xx=137+j*145,yy=80+i*56;d+=R(xx,yy,132,47,j===1?C.pale:'#f4f8f7','none',3);if(j!==1)d+=R(xx+14,yy+9,30,24,'#b8d7df','none',2)+L('M'+(xx+29)+' '+(yy+9)+'V'+(yy+33),C.white,2);else d+=L('M'+(xx+15)+' '+(yy+36)+'h20v-9h20v-9h20',C.blue,3)}}return d+L('M124 137H574M124 193H574',C.line,3)+L('M350 78V247',C.blue,6);
}
if(kind==='house'){s=house();s+=hit(0,R(285,78,130,168,k===0?'#ffb96d66':'#1686a01a',k===0?C.orange:C.blue,3)+T(350,160,'Общая зона',16,C.ink,'middle',true),a);s+=hit(1,R(139,81,130,48,k===1?C.warm:'#ffffff99',k===1?C.orange:C.line,3)+T(204,111,'Квартира',16),b);s+=label(0,35,266,300)+label(1,365,266,300);}
else if(kind==='roof'){s=house();if(x.id==='ice'){s+=hit(0,L('M104 70L350 22L594 70',k===0?C.orange:C.blue,9)+[135,160,188,215,525,550].map(xx=>L('M'+xx+' 66v'+(15+xx%20),C.blue,4)).join(''),a);s+=hit(1,R(574,130,82,10,h1,C.ink,2)+L('M595 141v22m20-22v15m20-15v20',k===1?C.orange:C.blue,4),b);}else{s+=hit(1,L('M104 70L350 22L594 70',k===1?C.orange:C.blue,10),b);s+=hit(0,R(265,43,67,24,h0,C.orange,3)+L('M277 55h43',C.orange,4),a);}s+=label(0,35,266,300)+label(1,365,266,300);}
else if(kind==='yard'){s=R(32,30,636,232,'#deeee1','none',10)+R(70,55,360,173,k===0?'#fff4dc':'#f4f8f7',k===1&&x.id==='land'?C.muted:C.orange,4)+L('M70 55H430V228H70Z',k===1&&x.id==='land'?C.muted:C.orange,3,'8 6')+R(130,82,210,100,C.white,C.ink,5)+T(235,137,'МКД',28,C.ink,'middle',true)+hit(0,L('M90 208H410',k===0?C.orange:'#7a9ca2',17)+T(240,200,x.id==='land'?'Граница участка':'Дорога двора',15),a)+hit(1,L('M480 45V242',k===1?C.orange:'#7a9ca2',25)+T(530,147,'Внешняя',15)+T(530,166,'территория',15),b)+label(0,35,266,300)+label(1,365,266,300);}
else if(['pipes','leak','heat'].includes(kind)){s=R(42,36,616,220,'#f4f8f7','none',12)+R(68,56,190,180,'#e5f2f4',C.line,6)+R(278,56,355,180,C.white,C.line,6)+T(163,79,'Общая сеть',17)+T(455,79,'Квартира',17)+L('M160 94V222M160 140H500M160 204H500',C.blue,12)+L('M268 58V232',C.orange,2,'6 5')+T(268,250,'Условная граница',13,C.muted)+hit(0,O(160,140,20,k===0?C.orange:C.blue)+T(160,146,'1',17,C.white),a)+hit(1,O(500,140,20,k===1?C.orange:C.blue)+T(500,146,'2',17,C.white),b);if(kind==='leak'){const px=k===1?500:160;s+=L('M'+px+' 162q-35 35 8 59q40-20-8-59',C.blue,3)+T(px+35,228,'Протечка',14,C.blue);}else if(kind==='heat'){s+=R(390,117,180,110,k===0?C.warm:C.pale,C.orange)+[410,435,460,485,510,535].map(xx=>L('M'+xx+' 126V219',C.white,4)).join('')+O(160,172,17,C.white,C.blue)+T(160,178,'Q',14); }else{s+=R(380,160,170,47,k===1?C.warm:C.gray,C.line)+T(465,190,'Прибор',16);}s+=label(0,35,266,300)+label(1,365,266,300);}
else if(kind==='balcony'){s=R(85,40,315,207,'#dce9ec',C.ink,3)+R(125,70,170,116,'#b7dce8',C.ink,3)+L('M210 70V186',C.white,4)+R(299,140,270,13,C.gray,C.ink,3)+hit(0,R(410,66,159,74,k===0?C.warm:'#cfe9ef',C.blue,3)+L('M450 66V140M490 66V140M530 66V140',C.white,3)+T(490,57,'Остекление',16),a)+hit(1,R(303,153,265,50,k===1?C.warm:C.white,C.line,3)+T(435,183,'Балконная плита / фасад',16),b)+label(0,35,266,300)+label(1,365,266,300);}
else if(kind==='room'){s=R(55,40,590,213,C.white,C.ink,4)+L('M350 40V253M55 140H350',C.line,4);s+=hit(0,R(72,57,261,65,h0,C.line)+T(202,95,x.id==='storage'?'Общий доступ':'Обязательные работы',19)+R(72,155,261,78,h0,C.line)+T(202,202,x.id==='storage'?'Помещение':'Содержание',19),a);s+=hit(1,R(368,57,260,176,h1,C.line)+T(498,131,x.id==='storage'?'Личные вещи':'Дополнительные',19)+T(498,154,x.id==='storage'?'или ограничение':'работы',19),b);s+=label(0,35,266,300)+label(1,365,266,300);}
else if(kind==='meter'){s=R(45,40,610,211,'#edf5f6','none',10)+L('M65 146H635',C.blue,18)+hit(0,O(225,146,72,h0,C.blue)+O(225,146,49,C.white,C.blue)+L('M225 146L251 120',C.orange,5)+T(225,183,'00042',19,C.ink,'middle',true),a)+hit(1,O(475,146,72,h1,C.blue)+O(475,146,49,C.white,C.blue)+T(475,152,x.id==='seal'?'Пломба':'кВт·ч',20)+L('M475 98V75h30v30',C.orange,4),b)+label(0,35,266,300)+label(1,365,266,300);}
else if(kind==='share'){const total=num(v,'total',3000),area=num(v,'area',60),valid=total>0&&area>=0&&area<=total,p=valid?100*area/total:0;s=T(48,46,'Площади помещений',20,C.ink,'start',true)+R(48,70,604,70,C.pale,'none',8)+R(48,70,Math.max(0,604*p/100),70,C.orange,'none',4)+T(350,190,valid?p.toFixed(2)+'%':'Проверьте площади',valid?42:24,C.ink,'middle',true)+T(350,225,'Условная доля в общем имуществе',18,C.muted)+label(0,35,266,300)+label(1,365,266,300);note='Измените площади ползунками: оранжевый участок показывает вашу долю.';}
else if(kind==='votes'){const total=num(v,'total',3000),present=num(v,'present',1800),yes=num(v,'yes',1100),valid=total>0&&present<=total&&yes<=present&&yes>=0;const t=valid?100*present/total:0,y=valid?100*yes/total:0;const xx=50,ww=600;s=T(xx,38,'Все голоса дома',19,C.ink,'start',true)+R(xx,58,ww,56,C.gray,'none',7)+R(xx,58,ww*t/100,56,C.pale,'none',5)+R(xx,58,ww*y/100,56,C.orange,'none',5)+L('M350 47V125',C.ink,2,'5 4')+T(350,143,'50%',15)+T(50,177,'Кворум: '+(valid?(t>50?'есть':'нет'):'проверьте числа'),20,C.ink,'start',true)+T(50,207,'За: '+(valid?y.toFixed(1):'—')+'% всех голосов',19,C.ink,'start')+T(650,207,'Участники: '+t.toFixed(1)+'%',19,C.ink,'end')+label(0,35,266,300)+label(1,365,266,300);note='Синее — участвующие, оранжевое — голоса за. Порог зависит от повестки; показаны два учебных варианта.';}
else if(kind==='money'||kind==='bill'){const m=kind==='bill'?[num(v,'maintenance',1800),num(v,'utilities',2400),num(v,'capital',600)]:[num(v,'area',60)*num(v,'rate',30)];const sum=m.reduce((a,b)=>a+b,0);s=T(45,40,kind==='bill'?'Структура расходов':'Площадь × ставка',21,C.ink,'start',true);let off=45;m.forEach((p,i)=>{const w=sum>0?610*p/sum:0;s+=hit(i===1?0:1,R(off,65,w,64,[C.blue,C.orange,C.green][i],'none',3),i===1?a:b);off+=w;});s+=T(350,185,rub(sum),40,C.ink,'middle',true)+T(350,218,kind==='bill'?'Содержание + услуги + капремонт':'Учебная сумма в месяц',17,C.muted)+label(0,35,266,300)+label(1,365,266,300);note='Двигайте ползунки — диаграмма и сумма изменятся. Это учебная модель, а не начисление по реальной квитанции.';}
else if(kind==='time'){const days=num(v,'days',10),p=pct(days/20*100);s=T(50,44,'От сообщения до собрания',21,C.ink,'start',true)+L('M55 140H645',C.line,8)+L('M55 140H'+(55+590*p/100)+'',C.blue,8)+O(55,140,15,C.blue)+O(55+590*p/100,140,17,C.orange)+T(55,177,'Сообщение',15)+T(645,177,'20 дней',15)+L('M350 91V157',C.ink,2,'5 4')+T(350,83,'10 дней',16)+T(350,223,days+' дн. · '+(days>=10?'интервал ≥ 10':'интервал < 10'),23,C.ink,'middle',true)+label(0,35,266,300)+label(1,365,266,300);note='Шкала показывает интервал до собрания. Для сообщения о результатах применяются отдельные правила.';}
else if(kind==='document'){s=R(35,38,290,210,h0,C.line,8)+R(375,38,290,210,h1,C.line,8)+hit(0,T(180,77,x.id==='contract'?'Решение ОСС':x.id==='challenge'?'Процедура':'Перечень',22,C.ink,'middle',true)+[0,1,2,3].map(i=>L('M75 '+(105+i*29)+'H283',C.blue,3)).join('')+O(270,217,15,C.green)+T(270,223,'✓',16,C.white),a)+hit(1,T(520,77,x.id==='contract'?'Конкурс / иное':x.id==='challenge'?'Права':'Правовой режим',21,C.ink,'middle',true)+[0,1,2,3].map(i=>L('M415 '+(105+i*29)+'H623',C.muted,3)).join('')+O(610,217,15,C.orange)+T(610,223,'?',16,C.white),b)+label(0,35,266,300)+label(1,365,266,300);}
else{const center=x.id==='management'?'Управление':x.id==='direct'?'Договоры':x.id==='resources'?'Ресурсы':'Взносы';s=box(240,24,220,52,center,C.pale)+L('M350 76V112H165V151M350 112H535V151',C.blue,4)+A(165,145,7,C.blue)+A(535,145,7,C.blue)+hit(0,box(35,153,260,75,a,h0),a)+hit(1,box(405,153,260,75,b,h1),b)+label(0,35,266,300)+label(1,365,266,300);}
return{html:'<svg class="lab-scene" viewBox="0 0 700 315" xmlns="http://www.w3.org/2000/svg" role="group" aria-label="'+E(title)+'"><defs><pattern id="labgrid" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0H0V20" fill="none" stroke="#b4c9d1" stroke-opacity=".25"/></pattern></defs><rect width="700" height="315" rx="14" fill="#eff6f8"/><rect width="700" height="315" rx="14" fill="url(#labgrid)"/>'+s+'</svg>',note};
}
const fields={share:[['area','Площадь квартиры, м²',60,1,300,1],['total','Площадь всех помещений, м²',3000,100,20000,50]],votes:[['total','Все голоса',3000,100,10000,10],['present','Участники',1800,0,10000,10],['yes','За',1100,0,10000,10]],payment:[['area','Площадь, м²',60,1,300,1],['rate','Ставка, ₽/м²',30,0,150,1]],bill:[['maintenance','Содержание, ₽',1800,0,15000,100],['utilities','Услуги, ₽',2400,0,15000,100],['capital','Капремонт, ₽',600,0,5000,50]],days:[['days','Интервал, дней',10,0,30,1]]};
function render(x,st,root,onChoice,onNumber){if(!N[x.id])return false;root.replaceChildren();const top=document.createElement('div');top.className='lab-head';top.innerHTML='<span>ВИЗУАЛЬНАЯ ЛАБОРАТОРИЯ</span><b>'+E(N[x.id][1])+'</b>';const scene=document.createElement('div');scene.className='lab-wrap';const note=document.createElement('p');note.className='lab-note';const controls=document.createElement('div');controls.className='lab-controls';
function draw(){const d=svg(x,st);scene.innerHTML=d.html;note.textContent=d.note;scene.querySelectorAll('[data-vchoice]').forEach(g=>{const f=()=>onChoice(+g.dataset.vchoice);g.onclick=f;g.onkeydown=e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();f()}}});}
root.append(top,scene,controls,note);draw();
for(const [key,label,def,min,max,step] of fields[x.model]||[]){const l=document.createElement('label');l.className='lab-control';const caption=document.createElement('span');caption.textContent=label;const range=document.createElement('input');range.type='range';range.min=min;range.max=max;range.step=step;const n=document.createElement('input');n.type='number';n.min=min;n.max=max;n.step=step;n.setAttribute('aria-label',label);range.setAttribute('aria-label',label+' — ползунок');const val=st.numbers[key]??def;st.numbers[key]=val;range.value=val;n.value=val;function apply(value,other){if(value==='')return;const vv=Number(value);if(!Number.isFinite(vv)||vv<min||vv>max)return;st.numbers[key]=vv;other.value=vv;draw();onNumber();}range.oninput=()=>apply(range.value,n);n.oninput=()=>apply(n.value,range);l.append(caption,n,range);controls.append(l)}
if(x.model==='heat'){for(const [key,label,opts] of [['season','Оплата',['Не установлено','Отопительный период','Весь год']],['meters','ИПУ',['Не установлено','Нет','В части','Во всех']]]){const l=document.createElement('label');l.className='lab-control';l.textContent=label;const s=document.createElement('select');opts.forEach(o=>s.add(new Option(o,o)));s.value=st.numbers[key]||opts[0];s.onchange=()=>{st.numbers[key]=s.value;onNumber();note.textContent='Маршрут определения формулы: период → ОДПУ → ИПУ. Формула здесь не рассчитывается.'};l.append(s);controls.append(l)}}return true;}
return{render,ids:Object.keys(N)};
})();
