{
const $=(s,r=document)=>r.querySelector(s),$$=(s,r=document)=>[...r.querySelectorAll(s)],root=document.documentElement;
// 章節資料:[id, 標題, 頁碼, done, 子項]
const DATA=[
['abstract','摘要','i',1],['abstract','ABSTRACT','ii',1,0,'en'],['ack','誌 謝','iv',1],['toc','目錄','v',1,0,'tc'],['toc','表目錄','vii',1,0,'tt'],['toc','圖目錄','ix',1,0,'tf'],
['ch1','第壹章、緒論',1,1,[['第一節 創作背景與動機',1],['第二節 創作目的',3],['第三節 創作方法',4],['第四節 創作範圍與限制',4],['第五節 創作架構與流程',5],['第六節 名詞解義',6]]],
['ch2','第貳章、文獻探討',7,1,[['第一節 裝飾紋樣起源與發展',7],['第二節 裝飾紋樣分類',10],['第三節 動物紋樣',13,[['(一) 歷代龍紋藝術特徵',14],['(二) 歷代鳳紋的藝術特徵',17]]],['第四節 植物紋樣',20],['第五節 吉祥圖案的背景',24,[['(一)民間吉祥文化的觀念',25],['(二)吉祥圖案類別',27],['(三)吉祥圖案的寓意',28]]],['第六節 小結',30]]],
['ch3','第參章、裝飾圖案組織形成及色彩應用',31,1,[['第一節 裝飾圖案形成要素',31],['第二節 裝飾圖案組織形式',38],['第三節 裝飾圖案形式美法則',44],['第四節 中國色彩聯想',47],['第五節 藍布印花紋樣表現形式',51],['第六節 小結',54]]],
['ch4','第肆章、創作手法參考與規畫執行',55,1,[['第一節 創作手法參考',55],['第二節 創作規畫內容',59,[['(一) 火旁龍活動六部曲',59],['(二) 苗栗客家龍的藝術象徵',64]]],['第三節 創作理念',66],['第四節 創作執行與規劃',66]]],
['ch5','第伍章、創作結論與建議',90,1,[['第一節 創作結論',90],['第二節 後續研究建議',92]]],
['refs','參考文獻',93,1]];
const LISTS=[[["表 1-1", "2014 客家藍染海報創作", 2], ["表 1-2", "2015 苗栗意象海報創作", 2], ["表 2-1", "裝飾紋樣文獻資料表", 10], ["表 2-2", "裝飾紋樣各時期分類表", 11], ["表 2-3", "裝飾紋樣類型統計表", 12], ["表 2-4", "裝飾紋樣主要/次要類別表", 12], ["表 2-5", "動物紋樣分類表", 13], ["表 2-6", "歷代龍紋藝術特徵", 14], ["表 2-7", "歷代鳳紋的藝術特徵", 17], ["表 2-8", "植物紋樣分類表", 21], ["表 2-9", "中國植物紋樣發展時期表", 21], ["表 2-10", "隋唐時期植物紋樣特徵表", 22], ["表 2-11", "隋唐時期典型植物紋樣", 23], ["表 2-12", "吉祥圖案類別分析表", 27], ["表 2-13", "吉祥圖案內容分類表", 27], ["表 2-14", "吉祥圖案寓意方式表 1", 28], ["表 2-15", "吉祥圖案寓意方式表 2", 29], ["表 3-1", "裝飾圖案形態構成要素", 31], ["表 3-2", "裝飾圖案構成資料參考表", 31], ["表 3-3", "點的特性與組織形式", 32], ["表 3-4", "線的特性與組織形式", 34], ["表 3-5", "面的特性與組織形式", 36], ["表 3-6", "裝飾圖案文獻參考表", 38], ["表 3-7", "單獨紋樣組織形式表", 39], ["表 3-8", "二方連續紋樣表", 41], ["表 3-9", "散點式四方連續紋樣", 42], ["表 3-10", "自由式四方連續紋樣", 43], ["表 3-11", "色彩三屬性", 47], ["表 3-12", "中國色彩意象表", 48], ["表 3-13", "藍布印花紋樣表現形式", 51], ["表 4-1", "作品參考 1", 55], ["表 4-2", "作品參考 2", 56], ["表 4-3", "作品參考 3", 57], ["表 4-4", "作品參考 4", 58], ["表 4-5", "作品參考 5", 58], ["表 4-6", "圖案設計應用軟體", 66], ["表 4-7", "藍布印花背景圖案資料表", 67], ["表 4-8", "創作主題名稱", 69]], [["圖 1-1", "創作研究流程圖", 5], ["圖 2-1", "彩陶魚紋", 7], ["圖 2-2", "彩陶人面魚紋", 7], ["圖 2-3", "獸面紋", 7], ["圖 2-4", "商代蟠龍紋", 7], ["圖 2-5", "漢朝金烏太陽圖像", 8], ["圖 2-6", "四神紋瓦當", 8], ["圖 2-7", "牡丹蓮花文藻井", 8], ["圖 2-8", "寶相花", 8], ["圖 2-9", "北宋牡丹花紋", 9], ["圖 2-10", "明朝紅瓷瓶", 9], ["圖 2-11", "四合如意紋", 9], ["圖 2-12", "福壽簍空瓶", 9], ["圖 2-13", "玉龍", 14], ["圖 2-14", "青銅器尖角龍紋", 14], ["圖 2-15", "多齒角龍紋", 14], ["圖 2-16", "舞龍活動", 15], ["圖 2-17", "唐朝蟠龍紋", 15], ["圖 2-18", "花瓶裝飾的行龍紋", 15], ["圖 2-19", "方盒雙龍紋樣", 15], ["圖 2-20", "建築裝飾紋樣", 16], ["圖 2-21", "行龍紋團花紋樣", 16], ["圖 2-22", "鳳鳥向陽圖案", 17], ["圖 2-23", "商周鳳鳥圖案", 17], ["圖 2-24", "商周鳳鳥圖案", 17], ["圖 2-25", "漢朝瓦當", 18], ["圖 2-26", "唐朝雙鳳紋銅鏡", 18], ["圖 2-27", "青花鳳首紋飾編壺", 18], ["圖 2-28", "藍布印花鳳紋", 19], ["圖 2-29", "鳳凰雙囍", 19], ["圖 2-30", "戲劇服裝團鳳圖", 19], ["圖 2-31", "民間包袱布鳳鳥圖", 19], ["圖 2-32", "苗族刺繡鳳紋圖", 19], ["圖 2-33", "史前彩陶花瓣紋", 20], ["圖 2-34", "戰國銅器蓮紋圖", 20], ["圖 2-35", "圓花", 22], ["圖 2-36", "折花紋", 22], ["圖 2-37", "唐朝金銀平脫盒", 22], ["圖 2-38", "寶相花", 23], ["圖 2-39", "卷草紋", 23], ["圖 2-40", "晚唐牡丹紋", 23], ["圖 3-1", "點的組織形式 1", 32], ["圖 3-2", "點的組織形式 2", 32], ["圖 3-3", "形不同也可表現點", 33], ["圖 3-4", "有規則性的點", 33], ["圖 3-5", "不同造形的點構成的面", 33], ["圖 3-6", "不規則的點構成", 33], ["圖 3-7", "的組織形式 1", 34], ["圖 3-8", "線的組織形式 2", 34], ["圖 3-9", "平行線", 35], ["圖 3-10", "自由曲線", 35], ["圖 3-11", "各種線構成幅射線", 35], ["圖 3-12", "直線空間構成", 35], ["圖 3-13", "偶然成形的面", 36], ["圖 3-14", "有規則造形組合的面", 36], ["圖 3-15", "線條結合同心圓形成的面", 37], ["圖 3-16", "具有空間感的面構成", 37], ["圖 3-17", "自由分割的平面造形", 37], ["圖 3-18", "不皺形錯開產生的平面造形", 37], ["圖 3-19", "裝飾圖案組織形式圖", 38], ["圖 3-20", "單獨紋樣", 39], ["圖 3-21", "單獨紋樣組織形式圖 2", 40], ["圖 3-22", "並列式", 41], ["圖 3-23", "斜列式", 41], ["圖 3-24", "顛倒式", 41], ["圖 3-25", "波浪式", 41], ["圖 3-26", "兩點平排示意圖", 42], ["圖 3-27", "兩點平排法", 42], ["圖 3-28", "四點斜排示意圖", 42], ["圖 3-29", "四點斜排法", 42], ["圖 3-30", "四方連續紋樣自由排列", 43], ["圖 3-31", "四方連續紋樣幾個造形", 43], ["圖 3-32", "自然與和諧參考圖", 44], ["圖 3-33", "變化統一參考圖", 44], ["圖 3-34", "裙花設計左右對稱圖", 45], ["圖 3-35", "節奏韻律參考圖", 45], ["圖 3-36", "對比參考圖", 46], ["圖 3-37", "調和參考圖", 46], ["圖 3-38", "龍鳳呈祥", 51], ["圖 3-39", "鯉魚躍龍門", 51], ["圖 3-40", "蝶戀花", 51], ["圖 3-41", "四君子", 51], ["圖 3-42", "福壽平安", 52], ["圖 3-43", "麒麟送子", 52], ["圖 3-44", "囍上眉梢", 52], ["圖 3-45", "梅蘭雙囍", 52], ["圖 3-46", "圓點花紋", 53], ["圖 3-47", "水波紋", 53], ["圖 4-1", "設計師歐文‧瓊斯", 55], ["圖 4-2", "威廉·莫里斯", 56], ["圖 4-3", "橋詰清實", 57], ["圖 4-4", "糊龍師父 1", 59], ["圖 4-5", "糊龍師父 2", 59], ["圖 4-6", "白雄雞", 60], ["圖 4-7", "白雄雞血", 60], ["圖 4-8", "祥龍點睛", 60], ["圖 4-9", "金花紅布", 60], ["圖 4-10", "迎龍", 61], ["圖 4-11", "迎龍表演", 61], ["圖 4-12", "跟龍表演 1", 62], ["圖 4-13", "跟龍表演 2", 62], ["圖 4-14", "炸龍 1", 62], ["圖 4-15", "炸龍 2", 62], ["圖 4-16", "化龍儀式 1", 63], ["圖 4-17", "化龍儀式 2", 63], ["圖 4-18", "化龍儀式 3", 63], ["圖 4-19", "化龍儀式 4", 63], ["圖 4-20", "糊龍活動 1", 64], ["圖 4-21", "糊龍活動 2", 64], ["圖 4-22", "糊龍活動 3", 64], ["圖 4-23", "糊龍活動 4", 64], ["圖 4-24", "龍的文創商品 1", 65], ["圖 4-25", "龍的文創商品 2", 65], ["圖 4-26", "龍的文創商品 3", 65], ["圖 4-27", "龍的文創商品 4", 65], ["圖 4-28", "Photoshop 圖層混合功能", 67], ["圖 4-29", "藍布印花背景", 68]]];
// 目錄
$('#pc ul').innerHTML=DATA.map(([id,t,p,d,c,tab])=>`<li><a class="l0" href="#${id}"${tab?` data-tab="${tab}"`:id=='abstract'?' data-tab="zh"':''}>${t}<span class="n">${p}</span></a></li>`+(c||[]).map(([s,q,k],i)=>`<li><a class="l1" href="#${id}-${i+1}">${s}<span class="n">${q}</span></a></li>`+(k||[]).map(([a,b],j)=>`<li><a class="l2" href="#${id}-${i+1}-${j+1}">${a}<span class="n">${b}</span></a></li>`).join('')).join('')).join('');
const CN={1:'第壹章',2:'第貳章',3:'第參章',4:'第肆章'},figId=a=>a.replace('表 ','t').replace('圖 ','f');
['#pt','#pf'].forEach((s,i)=>$(s).innerHTML=[1,2,3,4].map(n=>`<h3>${CN[n]}</h3><ul class="toc two">`+LISTS[i].filter(x=>x[0][2]==n).map(([a,b,p])=>{const h=`<span style="white-space:nowrap">${a}</span><span>${b}</span><span class="n">${p}</span>`;return'<li>'+(document.getElementById(figId(a))?`<a href="#${figId(a)}">${h}</a>`:`<div class="r">${h}</div>`)+'</li>'}).join('')+'</ul>').join(''));
// 側邊選單
const side=[['cover','封面',,1],['abstract','摘要',,1],['keywords','關鍵字',,1],['toc','目錄',,1],...DATA.slice(6,10),['gallery','作品展廳',,1,[['01 糊龍'],['02 點睛'],['03 迎龍'],['04 跈龍'],['05 火旁龍'],['06 化龍'],['主題設計']]],DATA[10],DATA[11],['ack','誌謝',,1],['index','圖表索引',,1],['info','作者及論文基本資料',,1]];
$('#side ul').innerHTML=side.map(([id,t,,d,c])=>`<li><a href="#${id}">${t}</a>${d&&c?'<ul>'+c.map((s,i)=>`<li><a href="#${id}-${i+1}">${s[0]}</a></li>`).join('')+'</ul>':''}</li>`).join('');
// 分頁切換
const pick=b=>{const g=b.parentNode;$$('button',g).forEach(x=>{const on=x===b;x.setAttribute('aria-selected',on);x.tabIndex=on?0:-1;$('#'+x.getAttribute('aria-controls')).hidden=!on});
if(b.id=='tzh'||b.id=='ten'){const e=b.id=='ten';$('#abt').textContent=e?'ABSTRACT':'摘要';$('#abp').textContent=e?'論文頁 ii–iii':'論文頁 i'}};
$$('[role=tablist]').forEach(g=>{g.onclick=e=>{const b=e.target.closest('button');if(b)pick(b)};g.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d){const a=$$('button',g),n=a[(a.indexOf(e.target)+d+a.length)%a.length];pick(n);n.focus()}}});
$('#pc').addEventListener('click',e=>{const a=e.target.closest('[data-tab]');if(a)pick($('#'+({zh:'tzh',en:'ten'}[a.dataset.tab]||a.dataset.tab)))});
// 章節抽屜
const mb=$('#menu'),sd=$('#side'),mq=matchMedia('(max-width:1099px)');
const drawer=o=>{document.body.classList.toggle('open',o);mb.setAttribute('aria-expanded',o);mb.textContent=o?'關閉':'章節';if(o)$('a',sd).focus()};
mb.onclick=()=>drawer(!document.body.classList.contains('open'));$('#veil').onclick=()=>drawer(false);
sd.onclick=e=>{if(e.target.closest('a')&&mq.matches)drawer(false)};
addEventListener('keydown',e=>{if(e.key=='Escape'&&document.body.classList.contains('open')){drawer(false);mb.focus()}});mq.onchange=()=>drawer(false);
// 捲動定位與閱讀進度
const spies=$$('[data-spy]');let cur='',tick=0;
const spy=()=>{tick=0;const h=root.scrollHeight-innerHeight;$('#prog').style.transform=`scaleX(${h>0?Math.min(1,scrollY/h):0})`;
let id='cover';for(const s of spies)if(s.getBoundingClientRect().top<150)id=s.id;if(h>0&&scrollY>=h-2)id=spies.at(-1).id;
if(id===cur)return;cur=id;const top=id.split('-')[0];
$$('#bar nav a').forEach(a=>a.hash=='#'+top?a.setAttribute('aria-current','true'):a.removeAttribute('aria-current'));
$$('a',sd).forEach(a=>{if(a.hash=='#'+id){a.setAttribute('aria-current','true');const r=a.offsetTop;if(r<sd.scrollTop+20||r>sd.scrollTop+sd.clientHeight-60)sd.scrollTop=r-sd.clientHeight/2}else a.removeAttribute('aria-current')})};
addEventListener('scroll',()=>{if(!tick)tick=requestAnimationFrame(spy)},{passive:true});addEventListener('resize',spy);
// 字級
const KS=[.9,1,1.15,1.3];let k=1;try{const s=localStorage.getItem('thesis-fs');if(s in KS)k=+s}catch{}
const fs=()=>{root.style.setProperty('--k',KS[k]);$('#fsm').disabled=k==0;$('#fsp').disabled=k==3;try{localStorage.setItem('thesis-fs',k)}catch{}};
$('#fsm').onclick=()=>{k=Math.max(0,k-1);fs()};$('#fsp').onclick=()=>{k=Math.min(3,k+1);fs()};fs();
// 關鍵字標示
let at=-1;const clear=()=>{$$('mark').forEach(m=>{const p=m.parentNode;m.replaceWith(m.textContent);p.normalize()});$$('#kw button').forEach(b=>b.setAttribute('aria-pressed',false));$('#find').hidden=true;at=-1};
let word='';const label=()=>{$('#find span').textContent=`「${word}」${at<0?'共 '+$$('mark').length+' 處':(at+1)+' / '+$$('mark').length}`};
$('#kw').onclick=e=>{const b=e.target.closest('button');if(!b)return;const off=b.getAttribute('aria-pressed')=='true';clear();if(off)return;word=b.dataset.w;
$$('.mk').forEach(r=>{const w=document.createTreeWalker(r,4),ns=[];while(w.nextNode())ns.push(w.currentNode);ns.forEach(n=>{const a=n.data.split(word);if(a.length<2)return;const f=document.createDocumentFragment();a.forEach((s,i)=>{if(i){const m=document.createElement('mark');m.textContent=word;f.append(m)}f.append(s)});n.replaceWith(f)})});
b.setAttribute('aria-pressed',true);$('#find').hidden=false;label()};
$('#nx').onclick=()=>{const a=$$('mark');if(!a.length)return;a[at]?.classList.remove('on');at=(at+1)%a.length;if(a[at].closest('#zh'))pick($('#tzh'));a[at].classList.add('on');a[at].scrollIntoView({block:'center'});label()};$('#cl').onclick=clear;
// 圖片檢視
const lb=$('#lb');document.addEventListener('click',e=>{const b=e.target.closest('.zoom');if(!b)return;const i=$('img',b),o=$('img',lb);o.src=i.src;o.alt=i.alt;$('span',lb).textContent=b.dataset.c;lb.showModal()});
$('#lx').onclick=()=>lb.close();$('.i',lb).onclick=e=>{if(e.target.tagName!='IMG')lb.close()};
// 複製引用
$('#cp').onclick=async e=>{const b=e.currentTarget;try{await navigator.clipboard.writeText($('#cite').textContent);b.textContent='已複製'}catch{getSelection().selectAllChildren($('#cite'));b.textContent='已選取文字,請按複製'}setTimeout(()=>b.textContent='複製引用格式',2500)};
// ───── 第二階段:互動示意 ─────
const QT={"pt": "有關點的幾何形態來說分為方點、圓點或是三角等形態，每個造形都給人不一樣的感覺，例如圓代表圓滿，方點給人安定穩重、三角給人尖銳的感覺", "p1": "規律的點：主要是大小，位置，形狀都相同的排列。", "p2": "自由的點：主要是大小，位置，形狀都不規律的排列。", "l0": "若是直線，代表比較單純，若是直線與曲線的組合，就能成為不同的裝飾效果", "l1": "直線：平行線、垂直線、折線、交叉線等", "l2": "曲線：弧線、單曲線、雙曲線、拋物線、圓、心形、等等", "m0": "有關面的特性，非常豐富多彩，通常隨著造形、大小、或是顏色，產生不同的變化效果", "m1": "幾何圖形：三角形、正方形、梯形、圓形、菱形、等等", "m2": "規律圖形：動物，水果，植物等等", "m3": "不規則圖形：自由組合自己想要的圖形", "sy0": "從一條中心的軸線或中心的支點出發而成的，在軸線的上下或左右的兩邊必須形狀相同，色彩相同，當然量亦相等", "sy": ["左右對稱：兩邊造形、顏色相同。", "上下對稱：上下造形、顏色相同。", "三方對稱：三角對稱。", "四方對稱：上下左右形同，顏色亦同。", "多方對稱：如五方、六方，或圓形。", "斜方對稱：對角線、交叉線的兩邊造形顏色相同"], "ba0": "是從一條中心的軸線或中心的支點，在其軸線或支點的兩邊，以及上下的形狀不同，色彩不同，但其量是相等的，所以均衡形式富變化，生動活潑。", "ba": ["量的均衡：大小，比例，輕重等。", "呼應均衡：顏色調合，主副關係，造形延伸等。", "方向均衡：鳥飛的方向、魚游的方向，人走的方向等。"], "e2": ["依照紋樣，有固定之位置，及一定的間隔和空間並列而成。", "設計的紋樣，有斜面向的造形，不同上下方，而向斜方上下的，保有固定之位置的間隔連褸而成。", "將有方向性的紋樣，不以同一方向排列，而用上下顚倒的方式，以改變其方向的並列。", "將連續的紋樣，排成如水之波溟形式，上下皆有柔軟的弧線而成。"], "e4": ["單位紋樣中的主紋樣沿水準方向或垂直方向反復出現。設計時可以根據單位中所含散點數量等分單位各邊，分格後依據一行一列一散點的原則填入各散點即可。", "單位紋樣中的主紋樣沿斜線方向反復出現，又稱階梯錯接法或移位排列法，可以是縱向不移位而橫向移位，也可以是橫向不移位而縱向移位。"], "e5": ["以斜向的架構為主，並調整不同圖案作為連續性變化，使紋樣顯得流暢柔和", "以幾何形為基礎構成的連續性骨架，骨架基礎上添加一些適合紋樣，會豐富裝飾效果。"]};
const press=(g,b)=>$$('button',g).forEach(x=>x.setAttribute('aria-pressed',x===b)),val=g=>$('[aria-pressed=true]',g)?.dataset.v;
const onseg=(id,fn)=>$(id).addEventListener('click',e=>{const b=e.target.closest('button');if(b){press($(id),b);fn(b.dataset.v,b)}});
// 時間軸
{const tl=$('#tl'),it=[...tl.children],pos=()=>{const x=tl.scrollLeft,end=x>=tl.scrollWidth-tl.clientWidth-4;let n=0;it.forEach((l,i)=>{if(l.offsetLeft-tl.offsetLeft-30<=x)n=i});return[end?it.length-1:n,end]};
const up=()=>{const[n,end]=pos();it.forEach((l,i)=>l.classList.toggle('on',i===n));$('#tlp').disabled=tl.scrollLeft<4;$('#tln').disabled=end;$('#tls').textContent=$('h5',it[n]).textContent};
const go=d=>{const o=it.map(l=>l.offsetLeft-tl.offsetLeft-20),x=tl.scrollLeft,left=d>0?o.find(v=>v>x+6):o.findLast(v=>v<x-6);tl.scrollTo({left:left??0,behavior:matchMedia('(prefers-reduced-motion:reduce)').matches?'auto':'smooth'})};
$('#tlp').onclick=()=>go(-1);$('#tln').onclick=()=>go(1);tl.addEventListener('scroll',up,{passive:true});addEventListener('resize',up);tl.onkeydown=e=>{const d={ArrowRight:1,ArrowLeft:-1}[e.key];if(d&&e.target===tl){e.preventDefault();go(d)}};up()}
// 表 2-2 查找
onseg('#ty',v=>{const names=[];$$('#t2-2 tbody tr').forEach(r=>{const c=r.cells[1],t=c.textContent,hit=!v||t.split('、').includes(v);r.classList.toggle('dim',!hit);c.textContent=t;if(v&&hit){names.push(r.cells[0].textContent);const i=t.indexOf(v),m=document.createElement('em');m.textContent=v;c.replaceChildren(t.slice(0,i),m,t.slice(i+v.length))}});$('#tyo').textContent=v?`表 2-2 中列有「${v}」的時期：${names.join('、')}。`:'目前顯示全部時期。'});
// 龍鳳比較
{const ONLY={tang:'唐朝時期',song:'宋朝時期'},put=(t,box,e)=>{const r=$$(`#${t} .era`).filter(x=>x.dataset.era.split(' ').includes(e)).map(x=>{const c=x.cloneNode(true);$$('[id]',c).forEach(n=>n.removeAttribute('id'));if(x.dataset.era.includes(' '))$$('.e1',c).forEach(n=>{if(n.dataset.sub!==ONLY[e])n.remove()});return c});$(box).replaceChildren(...r)},show=e=>{put('t2-6','#cd',e);put('t2-7','#cp2',e)};onseg('#era',show);show('neo')}
// 共用單位紋樣(網站繪製)
const MO={flower:()=>[0,60,120,180,240,300].map(a=>`<ellipse cx="0" cy="-25" rx="11.5" ry="19" transform="rotate(${a})"/>`).join('')+'<circle r="7.5" fill="var(--sb)"/><circle r="4"/>',
sprig:()=>'<path d="M-6 42C-14 16-4-14 12-36" fill="none" stroke="currentColor" stroke-width="3.5" stroke-linecap="round"/>'+[[-10,22,-70],[-9,4,48],[-5,-10,-62],[2,-22,62]].map(([x,y,r])=>`<path d="M0 0C7-7 8-20 0-30C-8-20-7-7 0 0Z" transform="translate(${x} ${y}) rotate(${r})"/>`).join('')+'<circle cx="13" cy="-39" r="7"/>',
cloud:()=>'<path d="M-42 24H40C54 24 54 4 39 3C42-14 22-20 14-9C10-32-18-32-19-9C-31-17-44-7-38 4C-54 6-54 24-42 24Z"/><g fill="none" stroke="var(--sb)" stroke-width="3" stroke-linecap="round"><path d="M-12-4C-14-18 8-18 7-5C6 4-6 3-5-5"/><path d="M-36 14C-38 2-22 2-23 11M34 14C36 2 20 2 21 11"/></g>'};
const svg=(w,h,s)=>`<svg viewBox="0 0 ${w} ${h}" fill="currentColor" role="img" aria-label="網站繪製的示意圖形" preserveAspectRatio="xMidYMid slice">${s}</svg>`;
const at2=(x,y,s=1,r=0,fx=1,fy=1)=>`<use href="#mo" transform="translate(${x.toFixed(1)} ${y.toFixed(1)}) rotate(${r}) scale(${(s*fx).toFixed(3)} ${(s*fy).toFixed(3)})"/>`;
const rnd=n=>{let a=n;return()=>{a=a*16807%2147483647;return a/2147483647}};
const quo=(src,...p)=>`<b>論文原文（${src}）</b>`+p.map(x=>`<p>${x}</p>`).join('');
// 點線面
{const K={p:[['reg','規律的點'],['free','自由的點']],l:['平行線','垂直線','折線','交叉線','弧線','單曲線','雙曲線','拋物線','圓','心形'].map(x=>[x,x]),f:['三角形','正方形','梯形','圓形','菱形'].map(x=>[x,x]).concat([['reg2','規律圖形'],['irr','不規則圖形']])};
let shape='c';const P=$('#pf2'),R=$('#pn');
const dot=(x,y,r,a=0)=>shape=='c'?`<circle cx="${x}" cy="${y}" r="${r}"/>`:shape=='s'?`<rect x="${x-r}" y="${y-r}" width="${2*r}" height="${2*r}" transform="rotate(${a} ${x} ${y})"/>`:`<path d="M0-${r*1.15}L${r*1.1} ${r*.8}H-${r*1.1}Z" transform="translate(${x} ${y}) rotate(${a})"/>`;
const draw=()=>{const k=val($('#pk')),m=val($('#pm')),n=+R.value;$('#pno').textContent=n;let s='',q='';
if(k=='p'){const c=n+2,r=Math.min(26,150/c);if(m=='reg')for(let i=0;i<c*1.5;i++)for(let j=0;j<c;j++)s+=dot((i+.5)*400/c,(j+.5)*400/c,r);
else{const g=rnd(41);for(let i=0;i<n*9;i++)s+=dot(30+g()*540,30+g()*340,5+g()*20,g()*360)}q=quo('表 3-3',QT.pt,m=='reg'?QT.p1:QT.p2)}
else if(k=='l'){const c=n+3,L=[];for(let i=0;i<c;i++){const t=(i+.5)/c,y=t*400,x=t*600,d=400/c;
L.push({'平行線':`M0 ${y}H600`,'垂直線':`M${x} 0V400`,'折線':`M0 ${y}`+[...Array(12)].map((_,j)=>`L${(j+1)*50} ${y+(j%2?0:-Math.min(40,d*.9))}`).join(''),'交叉線':`M${x*1.6-180} 0L${x*1.6-380} 400M${x*1.6-380} 0L${x*1.6-180} 400`,'弧線':`M${300-t*290} 400A${t*290} ${t*380} 0 0 1 ${300+t*290} 400`,'單曲線':`M0 ${y+60}Q300 ${y-130} 600 ${y+60}`,'雙曲線':`M0 ${y}C150 ${y-130} 200 ${y-130} 300 ${y}S450 ${y+130} 600 ${y}`,'拋物線':`M${300-t*285} 0Q300 ${760*t} ${300+t*285} 0`,'圓':`M300 ${200-t*185}A${t*185} ${t*185} 0 1 1 299.9 ${200-t*185}Z`,'心形':(z=>`M300 ${200+z*1.0}C${300-z*1.9} ${200-z*.15} ${300-z*.95} ${200-z*1.35} 300 ${200-z*.5}C${300+z*.95} ${200-z*1.35} ${300+z*1.9} ${200-z*.15} 300 ${200+z}Z`)(t*175)}[m])}
s=`<path d="${L.join('')}" fill="none" stroke="currentColor" stroke-width="${Math.max(2.5,14-n)}"/>`;q=quo('表 3-4',QT.l0,['平行線','垂直線','折線','交叉線'].includes(m)?QT.l1:QT.l2)}
else{const G={'三角形':'M0-44L46 38H-46Z','正方形':'M-40-40H40V40H-40Z','梯形':'M-26-36H26L46 36H-46Z','圓形':'M0-42A42 42 0 1 1-.1-42Z','菱形':'M0-48L36 0L0 48L-36 0Z'},A=['M-46 0C-26-30 12-28 26-4L46-22V24L26 6C12 30-26 28-46 0Z','M2-22C14-40 46-28 38 8C32 38 12 46 0 38C-12 46-32 38-38 8C-46-28-12-38-2-22C-4-32-2-42 8-48L13-43C6-38 3-32 2-22Z','M0 48C-4 30-40 20-34-14C-14-12-6-24 0-48C6-24 14-12 34-14C40 20 4 30 0 48Z'];
const c=Math.max(1,Math.round(n/2)),w=Math.ceil(c*1.5),z=400/c,g=rnd(97);for(let i=0;i<w;i++)for(let j=0;j<c;j++){const x=(i+.5)*600/w,y=(j+.5)*z,sc=z/112;let d=G[m];if(m=='reg2')d=A[(i+j)%3];if(m=='irr'){const v=[...Array(9)].map((_,a)=>{const r=20+g()*34,t=a*40*Math.PI/180;return[r*Math.cos(t),r*Math.sin(t)]}),md=(a,b)=>[(a[0]+b[0])/2,(a[1]+b[1])/2].map(x=>x.toFixed(1));d='M'+md(v[8],v[0])+v.map((p,a)=>`Q${p.map(x=>x.toFixed(1))} ${md(p,v[(a+1)%9])}`).join('')+'Z'}
s+=`<path d="${d}" transform="translate(${x} ${y}) scale(${Math.min(sc,600/w/100)})"/>`}q=quo('表 3-5',QT.m0,m=='reg2'?QT.m2:m=='irr'?QT.m3:QT.m1)}
$('#ps').innerHTML=svg(600,400,s);$('#pq').innerHTML=q};
const build=k=>{P.innerHTML=`<div class="seg" id="pm" role="group" aria-label="形式"><b>形式</b>${K[k].map(([v,t],i)=>`<button data-v="${v}" aria-pressed="${!i}">${t}</button>`).join('')}</div>`+(k=='p'?`<div class="seg" id="pz" role="group" aria-label="形狀"><b>形狀</b>${[['c','圓點'],['s','方點'],['t','三角']].map(([v,t])=>`<button data-v="${v}" aria-pressed="${v==shape}">${t}</button>`).join('')}</div>`:'');onseg('#pm',draw);if(k=='p')onseg('#pz',v=>{shape=v;draw()});draw()};
onseg('#pk',build);R.oninput=draw;build('p')}
// 紋樣排列
{const W={s:[['lr','左右對稱'],['tb','上下對稱'],['3','三方對稱'],['4','四方對稱'],['n','多方對稱'],['x','斜方對稱'],['b1','量的均衡'],['b2','呼應均衡'],['b3','方向均衡']],b:[['0','並列式'],['1','斜列式'],['2','顛倒式'],['3','波浪式']],q:[['0','平排法'],['1','斜排法'],['2','自由排列'],['3','幾何造形']]},R=$('#wn');
const draw=()=>{const k=val($('#wk')),m=val($('#wf')),mo=val($('#wm')),n=+R.value,O=v=>$(`#wo [data-v=${v}]`).getAttribute('aria-pressed')=='true',inv=O('inv'),dir=O('dir');let s='',g='',q='';
$('#wno').textContent=n;$('#wnl').textContent=k=='s'?(m=='n'?'方位數':'大小'):'密度';const ln=(a,b,c,d)=>`<path d="M${a} ${b}L${c} ${d}"/>`;
if(k=='s'){const z=1.5+(m=='n'?0:(n-5)*.1),C=(dx,dy,r,fx,fy)=>at2(300+dx,200+dy,z,r,fx,fy),o=62*z/1.5;
const ring=(c,e=0)=>{for(let i=0;i<c;i++){const a=i*360/c+e,t=(a-90)*Math.PI/180,d=c>3?112:100,zz=c>3?Math.min(1.75,8.8/c):z*1.2;s+=at2(300+d*Math.cos(t),200+d*Math.sin(t),zz,a);g+=ln(300,200,300+190*Math.cos(t),200+190*Math.sin(t))}};
if(m=='lr'){const b=z*1.6;s=at2(300+b*42,200,b,0,-1)+at2(300-b*42,200,b);g=ln(300,10,300,390)}
if(m=='tb'){const b=z*1.2;s=at2(300,200-b*50,b)+at2(300,200+b*50,b,0,1,-1);g=ln(60,200,540,200)}
if(m=='3')ring(3);if(m=='n')ring(Math.max(5,n));
if(m=='4'){const f=.95*z/1.5;s=[[-1,-1],[1,-1],[-1,1],[1,1]].map(([x,y])=>at2(300+x*f*72,200+y*f*94,f*1.9,0,-x,-y)).join('');g=ln(300,10,300,390)+ln(60,200,540,200)}
if(m=='x'){const f=z*1.1;s=[[0,-112,0,1],[0,112,180,1],[112,0,90,-1],[-112,0,-90,-1]].map(([x,y,r,x2])=>at2(300+x,200+y,f,r,x2)).join('');g=ln(110,10,490,390)+ln(490,10,110,390)}
if(m=='b1'){s=at2(195,200,z*1.75,-8)+[[385,105],[450,200],[385,295],[500,105],[500,295]].map(([x,y],i)=>at2(x,y,z*.5,i*25)).join('');g=ln(300,10,300,390)}
if(m=='b2'){s=at2(210,235,z*1.5,-20)+at2(400,120,z*.85,160)+at2(478,235,z*.5,130)+at2(340,325,z*.4,-40);g='<path d="M120 330Q300 200 520 70"/>'}
if(m=='b3'){s=[[120,270],[230,205],[340,140],[230,325],[340,260],[450,195]].map(([x,y],i)=>at2(x,y,z*(i%2?.62:.78),45)).join('');g=ln(60,365,500,90)+'<path d="M500 90l-26 4m26-4l-12 24"/>'}
q=m[0]=='b'?quo('表 3-7',QT.ba0,QT.ba[+m[1]-1]):quo('表 3-7',QT.sy0,QT.sy[['lr','tb','3','4','n','x'].indexOf(m)])}
if(k=='b'){const c=n+1,len=dir?400:600,mid=dir?300:200,d=len/c,z=Math.min(1.9,d/88),pt=(a,b,r,fy=1)=>dir?at2(mid-b,a,z,r+90,1,fy):at2(a,mid+b,z,r,1,fy),L=(a,b,c,e)=>dir?ln(mid-b,a,mid-e,c):ln(a,mid+b,c,mid+e),h=Math.max(50,60*z);
for(let i=0;i<c;i++){const x=(i+.5)*d;if(m=='0')s+=pt(x,0,0);if(m=='1')s+=pt(x,i%2?h*.28:-h*.28,32);if(m=='2')s+=pt(x,0,0,i%2?-1:1);if(m=='3')s+=pt(x,(i%2?1:-1)*h*.5,i%2?180:0);if(i)g+=L(i*d,-h*1.25,i*d,h*1.25)}
g+=L(0,-h*1.25,len,-h*1.25)+L(0,h*1.25,len,h*1.25);
if(m=='3'){let p='';for(let i=0;i<=c*12;i++){const a=i*d/12,b=-Math.sin(a/d*Math.PI)*h*-.62;p+=(i?'L':'M')+(dir?`${mid-b} ${a}`:`${a} ${mid+b}`)}s+=`<path d="${p}" fill="none" stroke="currentColor" stroke-width="4"/>`}
q=quo('表 3-8，圖 3-'+(22+ +m),QT.e2[+m])}
if(k=='q'){const u=600/(n*.75+.5),z=u/112;
if(m=='0')for(let i=-1;i<600/u+1;i++)for(let j=-1;j<400/u+1;j++){const a=at2((i+.25)*u,(j+.25)*u,z*.62)+at2((i+.75)*u,(j+.75)*u,z*.62);s+=a;g+=ln(i*u,0,i*u,400)+ln(0,j*u,600,j*u)}
if(m=='1')for(let i=-2;i<(dir?400:600)/u+2;i++)for(let j=-2;j<(dir?600:400)/u*2+2;j++){const sh=(((j%4)+4)%4)*.25,a=(i+sh)*u,b=(j+.5)*u*.55;s+=dir?at2(b,a,z*.6):at2(a,b,z*.6);if(((j%4)+4)%4==0)g+=dir?ln(b,a,b+u*2.2*.75,a+u*.75):ln(a,b,a+u*.75,b+u*1.65)}
if(m=='2'){const U=u*1.7,r=rnd(23),A=[...Array(7)].map((_,i)=>[(i*.36+r()*.12)%1,(i*.62+r()*.12)%1,.35+r()*.42,r()*360]);for(let i=-1;i<600/U+1;i++)for(let j=-1;j<400/U+1;j++){for(const[x,y,c,t]of A)s+=at2((i+x)*U,(j+y)*U,z*c*1.15,t);g+=ln(i*U,(j+1)*U,(i+1)*U,j*U)+ln(i*U,0,i*U,400)+ln(0,j*U,600,j*U)}}
if(m=='3'){let c='';for(let j=-1;j<400/(u*.5)+1;j++)for(let i=-1;i<600/u+1;i++){const x=(i+(j%2?.5:0))*u,y=j*u*.5;c+=`<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${(u*.5).toFixed(1)}"/>`;s+=at2(x,y,z*.42);g+=ln(x,y,x+u*.5,y+u*.5)+ln(x,y,x-u*.5,y+u*.5)}s=`<g fill="none" stroke="currentColor" stroke-width="2.5">${c}</g>`+s}
q=+m<2?quo('表 3-9',QT.e4[+m]):quo('表 3-10',QT.e5[+m-2])}
const D=$('#wo [data-v=dir]');D.hidden=!(k=='b'||k=='q'&&m=='1');D.textContent=k=='b'?'改為縱向':'改為縱向移位';
const st=$('#ws');st.classList.toggle('inv',inv);st.style.setProperty('--sb',inv?'#fbfaf5':'#171448');
st.innerHTML=svg(600,400,`<defs><g id="mo">${MO[mo]()}</g></defs>`+s+(O('grid')?`<g fill="none" stroke="${inv?'#9a7a2c':'#d8bf7c'}" stroke-width="1.6" stroke-dasharray="7 5">${g}</g>`:''));$('#wq').innerHTML=q};
const build=k=>{$('#wf').innerHTML=`<div class="seg" role="group" aria-label="排列方式"><b>排列方式</b>${W[k].map(([v,t],i)=>`<button data-v="${v}" aria-pressed="${!i}">${t}</button>`).join('')}</div>`;draw()};
onseg('#wk',build);onseg('#wf',draw);onseg('#wm',draw);$('#wo').onclick=e=>{const b=e.target.closest('button');if(b){b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!='true');draw()}};R.oninput=draw;build('s')}
// 色票複製
$('#t3-12').addEventListener('click',async e=>{const b=e.target.closest('.chip');if(!b)return;const o=$('#swo');try{await navigator.clipboard.writeText(b.dataset.copy);o.textContent=`已複製「${$('b',b).textContent}」的色彩代碼：${b.dataset.copy}`}catch{o.textContent=`「${$('b',b).textContent}」的色彩代碼：${b.dataset.copy}（瀏覽器未允許自動複製，請手動選取）`}});
// 藍布印花展示區篩選
const cloth=v=>$$('#t3-13 .clo').forEach(c=>c.hidden=!!v&&c.dataset.k!==v);onseg('#ck',cloth);
// 連到被篩選或收合的圖表時,先展開
const show=t=>{if(t.closest('.clo[hidden]')){press($('#ck'),$('#ck button'));cloth('')}let p;while(p=t.closest('[role=tabpanel][hidden]'))pick($('#'+p.getAttribute('aria-labelledby')))};
const reveal=h=>{const t=h&&h.length>1&&document.getElementById(h.slice(1));if(t)show(t);return t||undefined};
document.addEventListener('click',e=>{const a=e.target.closest('a[href^="#"]');if(a)reveal(a.hash)},true);
// ───── 第三階段:展廳、搜尋、索引、上下章 ─────
// 文化背景取自第二節原文
$$('.cl').forEach(b=>{const c=$('#'+b.dataset.from).cloneNode(true);$$('[id]',c).forEach(n=>n.removeAttribute('id'));$$('.mk',c).forEach(n=>n.classList.remove('mk'));$('h4',c)?.remove();b.append(...c.childNodes)});
// 分類瀏覽
{const f=()=>{const p=val($('#bp')),t=val($('#bt'));let n=0;$$('.wl li').forEach(l=>{const ok=(!p||l.dataset.p==p)&&(!t||l.dataset.t.split(' ').includes(t));l.hidden=!ok;n+=ok});$('#bo').textContent=n?`共 ${n} 件作品。紋樣類別由網站依表 2-5、表 2-8 與表 2-13 歸納。`:'沒有同時符合兩項條件的作品，請改選其他類別。'};onseg('#bp',f);onseg('#bt',f)}
// 上一件、下一件作品
{const w=[...Array(10)].map((_,i)=>$('#work-'+(i+1))),nm=x=>$('h4',x).textContent;w.forEach((x,i)=>{const d=document.createElement('nav');d.className='wn';d.ariaLabel='作品導覽';d.dataset.noidx='';d.innerHTML=(i?`<a class="btn" href="#work-${i}">上一件：${nm(w[i-1])}</a>`:'<span></span>')+(w[i+1]?`<a class="btn" href="#work-${i+2}">下一件：${nm(w[i+1])}</a>`:'');x.append(d)})}
// 上一章、下一章
{const o=[['toc','目錄'],['ch1','第壹章、緒論'],['ch2','第貳章、文獻探討'],['ch3','第參章、裝飾圖案組織形成及色彩應用'],['ch4','第肆章、創作手法參考與規畫執行'],['gallery','作品展廳'],['ch5','第伍章、創作結論與建議'],['refs','參考文獻'],['ack','誌謝'],['index','圖表索引'],['info','作者及論文基本資料']];
o.forEach(([id],i)=>{const n=document.createElement('nav'),a=o[i-1]||['abstract','摘要'],b=o[i+1];n.className='pager';n.ariaLabel='章節導覽';n.dataset.noidx='';n.innerHTML=`<a href="#${a[0]}"><span>上一頁</span><b>${a[1]}</b></a>`+(b?`<a class="nx" href="#${b[0]}"><span>下一頁</span><b>${b[1]}</b></a>`:'<a class="nx" href="#cover"><span>回到</span><b>首頁</b></a>');$('#'+id).append(n)})}
// 返回首頁、返回頂端
{const f=$('#fab'),g=()=>f.classList.toggle('on',scrollY>innerHeight*.8);addEventListener('scroll',g,{passive:true});g();$('#ftop').onclick=e=>{e.preventDefault();$('#'+(cur||'cover').split('-')[0]).scrollIntoView()}}
// 圖表索引
{const all=[...LISTS[0].map(x=>['t',...x]),...LISTS[1].map(x=>['f',...x])].map(([k,a,b,p])=>[k,a[2],figId(a),a,b,p]);const ws=$$('.work').map((w,i)=>['w','4',w.id,'作品 '+(i+1),$('h4',w).textContent,$('header p',w).textContent.match(/\d+–(\d+)/)[1]]);
const L=[...all.filter(x=>x[0]=='f'),...all.filter(x=>x[0]=='t'),...ws];
$('#ig').innerHTML=L.map(([k,c,id,a,b,p])=>{const im=k=='t'?null:$('img',document.getElementById(id));return`<li data-k="${k}" data-c="${c}" data-s="${(a+b+a.replace(' ','')).toLowerCase()}"><a href="#${id}"><div class="th ${k}">${im?`<img src="${im.getAttribute('src')}" loading="lazy" alt="">`:`<b class="kai">${a}</b>`}</div><span>${k=='t'?'':a+' '}${b}</span><small>論文頁 ${p}</small></a></li>`}).join('');
const f=()=>{const k=val($('#ik')),c=val($('#ic')),s=$('#iq').value.trim().toLowerCase();let n=0;$$('#ig li').forEach(l=>{const ok=(!k||l.dataset.k==k)&&(!c||l.dataset.c==c)&&(!s||l.dataset.s.includes(s));l.hidden=!ok;n+=ok});$('#io').textContent=n?`顯示 ${n} 項，共 ${L.length} 項。`:'沒有符合的圖表，請調整條件。'};onseg('#ik',f);onseg('#ic',f);$('#iq').oninput=f;f()}
// 全站搜尋
{const VM={'爲':'為','靑':'青','淸':'清','敎':'教','胗':'跈','着':'著','装':'裝','缘':'緣','説':'說','冋':'同','顚':'顛','台':'臺'},no=s=>[...s].map(c=>VM[c]||c).join('').toLowerCase(),SEL='p,li,td,th,dt,dd,figcaption,h2,h3,h4,h5,h6';let IX;
const lab={};DATA.forEach(([id,t,,,c])=>{lab[id]??=t;(c||[]).forEach((s,i)=>lab[`${id}-${i+1}`]=t.split('、')[0]+' '+s[0])});Object.assign(lab,{abstract:'摘要 ABSTRACT',keywords:'關鍵字',toc:'目錄',cover:'封面',gallery:'作品展廳',index:'圖表索引',info:'作者及論文基本資料',ack:'誌謝'});
const build=()=>{IX=[];$$(SEL).forEach(e=>{if(!e.closest('#cover,main')||e.closest('[data-noidx],#toc,#ig,.seg,.leg,.wl,#cd,#cp2,.quo,#index,.tlb')||$(SEL,e))return;const t=e.textContent.replace(/\s+/g,' ').trim();if(t.length>1)IX.push([e,t,no(t),e.closest('[data-spy]')?.id||'cover'])});
$$('#cover h1').forEach(e=>IX.unshift([e,e.textContent,no(e.textContent),'cover']))};
const go=()=>{const q=no($('#sq').value.trim()),w=q.split(/\s+/).filter(Boolean),R=$('#sr');R.replaceChildren();if(!w.length){$('#ss').textContent='輸入中文或英文字詞，可搜尋全部章節、圖表名稱、作品與參考文獻。多個字詞請用空格分開。';return}
IX||build();const h=IX.filter(x=>w.every(k=>x[2].includes(k)));$('#ss').textContent=h.length?`找到 ${h.length} 筆${h.length>200?'，顯示前 200 筆':''}。`:'沒有找到。可試試較短的字詞，例如「龍紋」「藍布印花」。';let last='';
h.slice(0,200).forEach(([e,t,n,id])=>{if(id!=last){const g=document.createElement('h3');g.textContent=lab[id]||id;R.append(g);last=id}const b=document.createElement('button'),i=n.indexOf(w[0]),a=Math.max(0,i-26),z=Math.min(t.length,i+w[0].length+70);b.type='button';const m=document.createElement('mark');m.textContent=t.slice(i,i+w[0].length);b.append((a?'…':'')+t.slice(a,i),m,t.slice(i+w[0].length,z)+(z<t.length?'…':''));
b.onclick=()=>{$('#sd').close();show(e);e.scrollIntoView({block:'center'});e.classList.add('hit');setTimeout(()=>e.classList.remove('hit'),3500)};R.append(b)})};
const open=()=>{if($('#sd').open)return;drawer2();$('#sd').showModal();$('#sq').focus();$('#sq').select();go()},drawer2=()=>document.body.classList.contains('open')&&drawer(false);
$('#sb').onclick=open;$('#sx').onclick=()=>$('#sd').close();$('#sq').oninput=go;$('#sd form').onsubmit=e=>{e.preventDefault();$('#sr button')?.click()};$('#sd').onclick=e=>{if(e.target===$('#sd'))$('#sd').close()};
addEventListener('keydown',e=>{if(e.key=='/'&&!/input|textarea/i.test(e.target.tagName)&&!$('dialog[open]')){e.preventDefault();open()}})}
addEventListener('hashchange',()=>reveal(location.hash));reveal(location.hash)?.scrollIntoView();spy();
}
