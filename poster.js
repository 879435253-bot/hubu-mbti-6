// v6: longer romantic copy, smaller poster display, no download link here
const THEMES = ['romance','doodle','prince'];

const ROMANTIC_LINES = [
  "今晚的月色很乖，像把心事藏好替我说喜欢；风从操场尽头吹过来，你的名字就顺着晚霞亮了一下。",
  "我们不必很厉害，刚好彼此喜欢就已经很浪漫；从图书馆到食堂的路灯，都在把温柔分给来回的我们。",
  "愿你所有的等待都有回应，所有的奔赴都被珍惜；在人海拥挤的大学四年，我们要做彼此独一份的惊喜。",
  "喜欢是一件不着急的事，我把日常慢慢叠好，一点点放进与你有关的未来；星星也在夜里练习如何更亮。",
  "想把秋天的晚风借来给你，把操场的月亮偷偷放进口袋；当我叫你的名字，灯光都轻轻点头。",
  "我走过很多路，最喜欢的还是从你那里出发再回到你那里；愿此刻不谈未来，也已经和未来撞了满怀。",
];

function traitsFromMBTI(mbti){
  const map = {
    E:["热场玩家","能量电台","社交体质"],
    I:["安静发光","自洽自洽","内心宇宙"],
    S:["脚踏实地","细节捕手","务实靠谱"],
    N:["点子工厂","浪漫脑洞","想象力+"],
    T:["理性派","逻辑清晰","效率优先"],
    F:["共情高手","温柔体贴","气氛组长"],
    J:["规划控","执行力强","井井有条"],
    P:["灵感即兴","弹性大师","拥抱变化"],
  };
  const out=[]; mbti.split('').forEach(ch=>{ const arr=map[ch]||[]; if(arr.length) out.push(arr[Math.floor(Math.random()*arr.length)]); });
  return [...new Set(out)].slice(0,4);
}

function baseCanvas(){
  const canvas = document.getElementById('posterCanvas');
  const exportW = 900, exportH = 1600; // 视觉更小一点，但仍清晰
  const dpr = Math.max(2, Math.min(3, window.devicePixelRatio || 1));
  canvas.width = exportW * (dpr/2);
  canvas.height = exportH * (dpr/2);
  canvas.style.aspectRatio = `${exportW} / ${exportH}`;
  const ctx = canvas.getContext('2d');
  return {canvas, ctx, w:canvas.width, h:canvas.height};
}

function bgGradient(ctx, w, h){
  const g = ctx.createLinearGradient(0,0,w,h);
  g.addColorStop(0,'#ffe5ef'); g.addColorStop(.6,'#f7e9ff'); g.addColorStop(1,'#e6f0ff');
  ctx.fillStyle = g; ctx.fillRect(0,0,w,h);
}
function drawHearts(ctx, w, h, count=18){
  function heart(x,y,s,a=0.12){
    ctx.save(); ctx.translate(x,y); ctx.rotate(-Math.PI/10); ctx.scale(s,s);
    ctx.globalAlpha=a; ctx.fillStyle='#ff6f91';
    ctx.beginPath(); ctx.moveTo(0,0);
    ctx.bezierCurveTo(-50,-50,-110,30,0,120);
    ctx.bezierCurveTo(110,30,50,-50,0,0);
    ctx.fill(); ctx.restore(); ctx.globalAlpha=1;
  }
  for(let i=0;i<count;i++){ heart(Math.random()*w, Math.random()*h, 0.6+Math.random()*1.4, 0.05+Math.random()*0.1); }
}
function drawDoodles(ctx,w,h){
  ctx.save();
  ctx.globalAlpha = .18; ctx.strokeStyle = '#ff6f91'; ctx.lineWidth = Math.max(3,w/300);
  for(let i=0;i<10;i++){ const x=Math.random()*w, y=Math.random()*h; ctx.beginPath(); ctx.arc(x,y, 20+Math.random()*80, 0, Math.PI*2); ctx.stroke(); }
  ctx.globalAlpha = .22;
  for(let i=0;i<6;i++){ const x=Math.random()*w, y=Math.random()*h; ctx.beginPath(); ctx.moveTo(x,y); ctx.bezierCurveTo(x+80,y-40,x+120,y+40,x+180,y-10); ctx.stroke(); }
  ctx.globalAlpha = .26; ctx.fillStyle = '#cbb2fe';
  for(let i=0;i<40;i++){ const x=Math.random()*w, y=Math.random()*h; ctx.beginPath();
    for(let k=0;k<5;k++){ const ang=(Math.PI*2/5)*k, r1=6, r2=3;
      const px=x+Math.cos(ang)*r1, py=y+Math.sin(ang)*r1;
      ctx.lineTo(px,py); ctx.lineTo(x+Math.cos(ang+Math.PI/5)*r2, y+Math.sin(ang+Math.PI/5)*r2);
    } ctx.closePath(); ctx.fill();
  }
  ctx.restore();
}
function drawPrince(ctx,w,h){
  for(let i=0;i<6;i++){
    const x=Math.random()*w, y=Math.random()*h*0.8, r=18+Math.random()*44;
    const g=ctx.createRadialGradient(x,y,r*0.2, x,y,r);
    g.addColorStop(0,'rgba(255,255,255,.6)'); g.addColorStop(1,'rgba(255,179,197,.45)');
    ctx.fillStyle=g; ctx.beginPath(); ctx.arc(x,y,r,0,Math.PI*2); ctx.fill();
    ctx.strokeStyle='rgba(203,178,254,.45)'; ctx.lineWidth = Math.max(2,w/400);
    ctx.beginPath(); ctx.ellipse(x,y, r*1.2, r*0.4, -Math.PI/6, 0, Math.PI*2); ctx.stroke();
  }
  ctx.strokeStyle='rgba(255,111,145,.35)'; ctx.lineWidth = Math.max(2,w/500);
  for(let i=0;i<10;i++){ const x=Math.random()*w, y=Math.random()*h*0.9; ctx.beginPath(); ctx.moveTo(x,y); ctx.lineTo(x-80,y-30); ctx.stroke(); }
  ctx.fillStyle='rgba(255,255,255,.6)';
  for(let i=0;i<80;i++){ ctx.beginPath(); ctx.arc(Math.random()*w, Math.random()*h, 1+Math.random()*2, 0, Math.PI*2); ctx.fill(); }
}

function letterByLetter(ctx, text, size, x, y, tracking=0){
  ctx.font = `700 ${size}px "Noto Serif SC","ZCOOL XiaoWei", serif`;
  ctx.textAlign = 'center'; ctx.fillStyle = '#2e2a2a';
  const chars = text.split('');
  const widths = chars.map(ch=>ctx.measureText(ch).width);
  const total = widths.reduce((a,b)=>a+b,0) + tracking*(chars.length-1);
  let cursor = x - total/2;
  chars.forEach((ch,i)=>{ const w = widths[i]; ctx.fillText(ch, cursor+w/2, y); cursor += w + tracking; });
}

function drawRibbon(ctx, txt, x, y){
  ctx.save();
  const padX = 26, padY = 14;
  ctx.font = `28px "Inter", system-ui`;
  const tw = ctx.measureText(txt).width;
  const w = tw + padX*2, h = 52;
  const r = 16;
  ctx.fillStyle = 'rgba(255,255,255,.92)';
  ctx.strokeStyle = '#ffc2d1'; ctx.lineWidth = 3;
  ctx.beginPath();
  ctx.moveTo(x-w/2+r, y);
  ctx.lineTo(x+w/2-r, y);
  ctx.quadraticCurveTo(x+w/2, y, x+w/2, y+r);
  ctx.lineTo(x+w/2, y+h-r);
  ctx.quadraticCurveTo(x+w/2, y+h, x+w/2-r, y+h);
  ctx.lineTo(x-w/2+r, y+h);
  ctx.quadraticCurveTo(x-w/2, y+h, x-w/2, y+h-r);
  ctx.lineTo(x-w/2, y+r);
  ctx.quadraticCurveTo(x-w/2, y, x-w/2+r, y);
  ctx.closePath(); ctx.fill(); ctx.stroke();
  ctx.fillStyle = '#5a5555'; ctx.textAlign='center'; ctx.fillText(txt, x, y+h-16);
  ctx.restore();
}

function drawTags(ctx, tags, w, startY){
  const padX=18, padY=10, r=14;
  let x = w*0.12, y = startY;
  ctx.font = `28px "Inter", system-ui`;
  tags.forEach((tag,i)=>{
    const tw = ctx.measureText(tag).width;
    const bw = tw + padX*2, bh = 46;
    if(x + bw > w*0.88){ x = w*0.12; y += bh + 12; }
    ctx.save();
    const rot = (i%2===0? -1 : 1) * 0.03;
    ctx.translate(x + bw/2, y + bh/2); ctx.rotate(rot);
    ctx.fillStyle = 'rgba(255,255,255,.9)';
    ctx.strokeStyle = '#ffc2d1'; ctx.lineWidth = 3;
    roundRect(ctx, -bw/2, -bh/2, bw, bh, r, true, true);
    ctx.fillStyle = '#ff4f82'; ctx.textAlign='center';
    ctx.fillText(tag, 0, bh/2 - 12);
    ctx.restore();
    x += bw + 10;
  });
  return y + 46;
}

function quoteBlock(ctx, line, w, y){
  ctx.save();
  ctx.fillStyle = '#2e2a2a';
  ctx.globalAlpha = .08;
  ctx.font = `160px "Ma Shan Zheng", "ZCOOL XiaoWei", serif`;
  ctx.fillText('“', w*0.12, y-10);
  ctx.fillText('”', w*0.88-40, y+140);
  ctx.globalAlpha = 1;
  ctx.fillStyle = '#3b3636';
  ctx.font = `44px "Ma Shan Zheng","ZCOOL XiaoWei", serif`;
  ctx.textAlign = 'center';
  const maxW = w*0.78;
  const chars = line.split('');
  let buf='', lines=[];
  chars.forEach(ch=>{
    const test = buf + ch;
    if(ctx.measureText(test).width <= maxW){ buf = test; }
    else { lines.push(buf); buf = ch; }
  });
  if(buf) lines.push(buf);
  lines.slice(0,4).forEach((ln,i)=> ctx.fillText(ln, w/2, y + i*50));
  ctx.restore();
}

function roundRect(ctx, x, y, w, h, r, fill, stroke){
  if (typeof r === 'number') r = {tl:r, tr:r, br:r, bl:r};
  ctx.beginPath();
  ctx.moveTo(x + r.tl, y);
  ctx.lineTo(x + w - r.tr, y);
  ctx.quadraticCurveTo(x + w, y, x + w, y + r.tr);
  ctx.lineTo(x + w, y + h - r.br);
  ctx.quadraticCurveTo(x + w, y + h, x + w - r.br, y + h);
  ctx.lineTo(x + r.bl, y + h);
  ctx.quadraticCurveTo(x, y + h, x, y + h - r.bl);
  ctx.lineTo(x, y + r.tl);
  ctx.quadraticCurveTo(x, y, x + r.tl, y);
  ctx.closePath();
  if (fill) ctx.fill();
  if (stroke) ctx.stroke();
}

function drawPoster({name, college, mbti, traits, phrase}){
  const {canvas, ctx, w, h} = baseCanvas();
  const theme = THEMES[Math.floor(Math.random()*THEMES.length)];
  bgGradient(ctx, w, h);
  if(theme==='romance') drawHearts(ctx,w,h,22);
  if(theme==='doodle') drawDoodles(ctx,w,h);
  if(theme==='prince') drawPrince(ctx,w,h);

  // Title
  ctx.fillStyle = '#2e2a2a';
  ctx.font = `600 ${Math.min(w,h)/20}px "Noto Serif SC","ZCOOL XiaoWei", serif`;
  ctx.textAlign='center';
  ctx.fillText('MBTI 浪漫测评', w/2, h*0.12);

  // Name & college
  letterByLetter(ctx, name, Math.min(w,h)/10.5, w/2, h*0.22, 10);
  drawRibbon(ctx, college, w/2, h*0.25);

  // MBTI badge
  const badgeW = w*0.52, badgeH = h*0.14, bx = (w-badgeW)/2, by = h*0.36;
  ctx.fillStyle = 'rgba(255,255,255,.95)'; ctx.strokeStyle = '#ffb6c1'; ctx.lineWidth = Math.max(4, w/260);
  roundRect(ctx, bx, by, badgeW, badgeH, 26, true, true);
  ctx.fillStyle = '#ff3f7a';
  ctx.font = `700 ${Math.min(w,h)/8.5}px "Inter"`;
  ctx.textAlign = 'center'; ctx.fillText(mbti, w/2, by + badgeH*0.68);

  // Tags
  const tagsY = drawTags(ctx, traits, w, by + badgeH + 34) + 56;

  // Long quote
  quoteBlock(ctx, phrase, w, tagsY);

  // Watermark
  ctx.globalAlpha = .22;
  ctx.font = `700 ${Math.min(w,h)/10}px "ZCOOL XiaoWei", serif`;
  ctx.textAlign='right'; ctx.fillText('湖北大学', w-40, h-40);
  ctx.globalAlpha = 1;

  return canvas.toDataURL('image/png');
}

window.Poster = { drawPoster, traitsFromMBTI, ROMANTIC_LINES };
