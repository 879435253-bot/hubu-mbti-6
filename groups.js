function makeBalancedGroups(list, size=10, malesPerGroup=5){
  const males = list.filter(x=>x.gender==='男');
  const females = list.filter(x=>x.gender==='女');
  const groups = [];
  function shuffle(a){ for(let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } }
  shuffle(males); shuffle(females);
  while(males.length>=malesPerGroup && females.length>=size-malesPerGroup){
    const g = [];
    pickDiverse(males, malesPerGroup, g);
    pickDiverse(females, size-malesPerGroup, g);
    groups.push({members:g});
  }
  const leftover = males.concat(females);
  if(leftover.length){
    const g = [];
    pickDiverse(leftover, Math.min(size, leftover.length), g);
    groups.push({members:g});
  }
  return groups;
}
function pickDiverse(pool, count, out){
  const used = new Set();
  for(let i=0;i<count && pool.length;i++){
    let idx = pool.findIndex(p=>!used.has(p.mbti));
    if(idx===-1) idx = 0;
    const [p] = pool.splice(idx,1);
    used.add(p.mbti);
    out.push(p);
  }
}
window.makeBalancedGroups = makeBalancedGroups;
