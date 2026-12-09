const $ = id => document.getElementById(id);
const silicon = '#668bad', film = '#58dbc5', resist = '#f6af67', exposed = '#f7d488';
const stages = [
 ['Quartz','石英','Quartz and quartzite supply silicon in the form of silicon dioxide. Carbon reduces silica at high temperature to produce metallurgical-grade silicon.','石英和石英岩提供二氧化硅。高温下用碳还原二氧化硅，得到冶金级硅。'],
 ['Purify','提纯','A common route converts silicon to volatile compounds, purifies them by distillation, and deposits high-purity polysilicon.','常见工艺先把硅转成挥发性化合物，经蒸馏提纯，再沉积为高纯多晶硅。'],
 ['Grow & slice','拉晶与切片','A seed crystal sets the orientation as an ingot grows from molten silicon. The ingot is then sliced, and the wafers are polished flat.','籽晶控制从硅熔体中生长的单晶棒的晶向。硅棒随后被切片，晶圆再经抛光。'],
 ['Build devices','制造器件','Repeating deposition, lithography, etching and local modification builds transistors on the wafer. Try one pattern-transfer cycle below.','反复沉积、光刻、刻蚀和局部改性，在晶圆上形成晶体管。下方可以演示一次图形转移。'],
 ['Wire','金属互连','Metal lines carry power and signals. Vias connect different wiring levels, while dielectric layers separate conductors.','金属线输送电源和信号，通孔连接不同布线层，介电层分隔导体。'],
 ['Test & package','测试与封装','Electrical tests help identify working dies. After dicing, selected dies are packaged for electrical connection, protection and heat transfer.','电测筛选合格裸片。切割后封装裸片，为它提供电连接、机械保护及散热路径。']
];
const steps = [
 ['Start','起始薄膜','The target film covers the silicon wafer.','目标薄膜覆盖在硅晶圆上。'],
 ['Coat','涂胶','A continuous layer of positive photoresist coats the target film.','在目标薄膜上涂一层连续的正性光刻胶。'],
 ['Expose','曝光','Light through the mask openings changes the chemistry of selected resist regions. The resist is still physically present.','光穿过掩模开口，改变局部光刻胶的化学性质。曝光后胶层此时还在。'],
 ['Develop','显影','Developer removes the exposed resist. The film underneath is still continuous.','显影去除曝光区域的胶，露出下方薄膜。此时薄膜本身仍然连续。'],
 ['Etch','刻蚀','Etching clears the target film through the openings. The remaining resist protects the film beneath it.','刻蚀从窗口处去除目标薄膜。剩余胶层保护下面的薄膜。'],
 ['Strip','去胶','The remaining resist is stripped. The pattern now resides in the target film.','去除剩余光刻胶。掩模图形已经转移到目标薄膜上。']
];
function makeButtons(target, data, select) {
 return data.map(([en,zh],index) => {
  const button = document.createElement('button');
  const translation = document.createElement('span');
  translation.lang = 'zh-Hans';
  translation.textContent = zh;
  button.type = 'button';
  button.append(en, translation);
  button.addEventListener('click', () => select(index));
  $(target).append(button);
  return button;
 });
}
function selected(buttons,index) {
 buttons.forEach((button, i) => button.setAttribute('aria-pressed',i===index));
}
function text(ctx,value,x,y,color='#e5f2f6',size=24,align='center') {
 ctx.fillStyle=color;
 ctx.font='600 '+size+'px "Segoe UI","Microsoft YaHei",sans-serif';
 ctx.textAlign=align;
 ctx.fillText(value,x,y);
}
function rect(ctx,x,y,w,h,color) {
 ctx.fillStyle=color;
 ctx.fillRect(x,y,w,h);
}
function oval(ctx,x,y,rx,ry,color) {
 ctx.fillStyle=color;
 ctx.beginPath();
 ctx.ellipse(x,y,rx,ry,0,0,Math.PI*2);
 ctx.fill();
}
function line(ctx,points,color,width=3) {
 ctx.beginPath();
 ctx.strokeStyle=color;
 ctx.lineWidth=width;
 points.forEach(([x,y],i)=>i===0?ctx.moveTo(x,y):ctx.lineTo(x,y));
 ctx.stroke();
}
const journeyCanvas=$('journey-art');
const art=journeyCanvas.getContext('2d');
const journeyButtons=makeButtons('journey-tabs',stages,showJourney);
const artLabels=[
 ['Quartz-rich feedstock / 富石英原料','Metallurgical silicon / 冶金级硅'],
 ['Distill silicon compounds / 蒸馏提纯','Deposit polysilicon / 沉积多晶硅'],
 ['Single-crystal ingot / 单晶硅棒','Polished wafer / 抛光晶圆'],
 ['Pattern the surface / 表面图形化','Transistors / 晶体管'],
 ['Metal lines / 金属线','Vias / 层间通孔'],
 ['Wafer with many dies / 含多个裸片的晶圆','Packaged chip / 封装芯片']
];
const artDraw=[
 () => {
  for(const [x,y,w,h] of [[125,229,52,105],[173,229,47,148],[216,229,40,92],[256,229,44,64]]) {
   art.fillStyle='#a9dceb';
   art.beginPath();
   art.moveTo(x,y); art.lineTo(x,y-h+20); art.lineTo(x+w*.45,y-h); art.lineTo(x+w,y-h+28); art.lineTo(x+w,y); art.fill();
   line(art,[[x+w*.45,y-h],[x+w*.45,y]],'#52778d',2);
  }
  for(const [x,y,w] of [[615,190,56],[667,152,67],[710,195,60],[765,167,40]]) {
   rect(art,x,y,w,46,'#7795ad');
   rect(art,x+6,y+6,w-12,9,'#aec8d5');
  }
 },
 () => {
  for(let i=0;i<4;i++) rect(art,142+i*27,113+i*14,21,112-i*14,i%2===0?'#5c9bb8':'#39738f');
  line(art,[[123,226],[267,226],[267,101],[304,101]],'#9fdbef',4);
  for(let i=0;i<7;i++) {
   rect(art,610+i*29,105,14,125,'#b1d2dc');
   oval(art,617+i*29,105,7,5,'#e3f5fa');
  }
  rect(art,595,230,223,12,'#456472');
 },
 () => {
  rect(art,158,122,117,112,'#6799b5'); oval(art,216,234,58,15,'#476f89'); oval(art,216,122,58,18,'#a8d1dd');
  rect(art,211,74,11,43,'#d9f1f6'); text(art,'↑',248,102,'#ffd18b',30);
  for(let i=0;i<4;i++) oval(art,706,228-i*17,99,24,i===3?'#bde8ec':'#507c99');
 },
 () => {
  rect(art,105,207,230,40,silicon); rect(art,105,188,230,19,film);
  for(const x of [105,201,294]) rect(art,x,165,x===201?51:40,23,resist);
  for(const x of [165,270]) text(art,'↓',x,153,exposed,26);
  rect(art,588,191,239,54,silicon);
  rect(art,612,191,61,22,'#79c8df'); rect(art,741,191,61,22,'#79c8df');
  rect(art,667,176,80,15,film); rect(art,676,139,62,37,resist);
 },
 () => {
  for(const [x,y,w] of [[114,135,210],[134,190,180],[592,135,226],[592,210,226]]) rect(art,x,y,w,18,'#ecaf72');
  for(const x of [629,747]) rect(art,x,153,26,57,'#ffd18b');
  line(art,[[583,180],[827,180]],'#40677d',2);
 },
 () => {
  oval(art,215,176,121,76,'#648cac');
  for(let row=0;row<5;row++) for(let col=0;col<7;col++) {
   if ((row-2)**2/6+(col-3)**2/14 > 1) continue;
   rect(art,124+col*26,115+row*24,23,20,(row===2&&col===3)?'#f1bb76':'#a5d3df');
  }
  for(let i=0;i<7;i++) {
   rect(art,617+i*27,114,14,29,'#cda873'); rect(art,617+i*27,209,14,29,'#cda873');
  }
  rect(art,586,135,243,82,'#334b5c'); rect(art,645,153,125,44,'#6c98b2'); rect(art,666,165,83,21,film);
 }
];
function showJourney(index) {
 const [en,zh,detail,translation]=stages[index];
 selected(journeyButtons,index);
 $('journey-name').textContent=en+' / '+zh;
 $('journey-en').textContent=detail; $('journey-zh').textContent=translation;
 journeyCanvas.setAttribute('aria-label',artLabels[index].join(' → '));
 art.clearRect(0,0,920,380);
 for(const x of [55,539]) {
  art.strokeStyle='#294755'; art.lineWidth=2; art.strokeRect(x,40,326,299);
 }
 text(art,'→',460,199,'#80e6d4',52);
 artDraw[index]();
 artLabels[index].forEach((label,i)=>{
  const [english,chinese]=label.split(' / ');
  text(art,english,i===0?218:702,290);
  text(art,chinese,i===0?218:702,317,'#a9cbd8',20);
 });
}

const mask=$('mask'), stack=$('stack'), topView=$('top-view'), shell=$('lab-shell');
const section=stack.getContext('2d'), topContext=topView.getContext('2d');
const buttons=makeButtons('steps',steps,showStep);
let step=0;
function showStep(index) {
 step=index;
 const [en,zh,detail,translation]=steps[index];
 selected(buttons,index);
 $('step-title').textContent=en+' / '+zh;
 $('step-en').textContent=detail; $('step-zh').textContent=translation;
 $('back').disabled=index===0;
 $('next').textContent=index===steps.length-1?'Restart / 重来 ↺':'Next / 下一步 →';
 const left=70,right=850;
 const gaps=mask.value==='pair'?[[244,348],[572,676]]:[[350,570]];
 const bounds=[left,...gaps.flat(),right];
 const solid=bounds.filter((_,i)=>i%2===0).map((x,i)=>[x,bounds[2*i+1]]);
 const full=[[left,right]];
 const draw=(ctx,ranges,y,h,color,map=x=>x)=>ranges.forEach(([start,end])=>rect(ctx,map(start),y,map(end)-map(start),h,color));
 section.clearRect(0,0,920,350);
 draw(section,full,239,73,silicon);
 draw(section,index>=4?solid:full,204,35,film);
 if(index>=1 && index<5) draw(section,index>=3?solid:full,164,40,resist);
 if(index===2) {
  draw(section,solid,89,13,'#94aabc');
  draw(section,gaps,164,40,exposed);
  text(section,'Mask / 掩模',460,76,'#dceaf0',22);
  gaps.forEach(([a,b])=>{
   const x=(a+b)/2;
   line(section,[[x,107],[x,143]],exposed,4);
   line(section,[[x-9,135],[x,145],[x+9,135]],exposed,4);
  });
 }
 if(index===4) gaps.forEach(([a,b])=>text(section,'↓',(a+b)/2,153,exposed,31));
 text(section,'Silicon wafer / 硅晶圆',460,285,'#0c202d',29);
 const map=x=>22+(x-left)*(316/(right-left));
 topContext.clearRect(0,0,360,178);
 draw(topContext,full,19,140,silicon,map);
 draw(topContext,index>=4?solid:full,19,140,film,map);
 if(index>=1 && index<5) draw(topContext,index>=3?solid:full,19,140,resist,map);
 if(index===2) draw(topContext,gaps,19,140,exposed,map);
 stack.setAttribute('aria-label',detail+' '+translation);
 topView.setAttribute('aria-label','Top view / 俯视图. '+detail+' '+translation);
}
$('back').addEventListener('click',()=>showStep(Math.max(0,step-1)));
$('next').addEventListener('click',()=>showStep((step+1)%steps.length));
mask.addEventListener('change',()=>showStep(step));
const present=$('present');
present.addEventListener('click',async()=>{
 try {
  await shell.requestFullscreen();
  $('next').focus();
 } catch {
  shell.scrollIntoView({block:'start'});
  $('next').focus({preventScroll:true});
 }
});
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement) present.focus();});
document.addEventListener('keydown',event=>{
 if(event.altKey||event.ctrlKey||event.metaKey||event.shiftKey||event.target===mask) return;
 const lab=$('lab').getBoundingClientRect();
 if(document.fullscreenElement!==shell && (lab.bottom<innerHeight/2||lab.top>innerHeight/2)) return;
 if(event.key==='ArrowRight'||event.key==='ArrowLeft'){
  event.preventDefault();
  showStep(Math.max(0,Math.min(steps.length-1,step+(event.key==='ArrowRight'?1:-1))));
 }
});
showJourney(0);
showStep(0);

