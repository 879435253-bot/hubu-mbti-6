const refreshBtn = document.getElementById('refresh');
const exportBtn = document.getElementById('exportCSV');
const makeGroupsBtn = document.getElementById('makeGroups');
const tableWrap = document.getElementById('tableWrap');
const stats = document.getElementById('stats');
const groupsWrap = document.getElementById('groupsWrap');

function load(){
  const list = JSON.parse(localStorage.getItem('hubu_mbti_records')||'[]');
  list.sort((a,b)=>a.ts-b.ts);
  stats.textContent = `总计 ${list.length} 人 · 男：${list.filter(x=>x.gender==='男').length} · 女：${list.filter(x=>x.gender==='女').length}`;
  const rows = list.map(x=>`<tr>
    <td>${x.name}</td><td>${x.college}</td><td>${x.studentId}</td><td>${x.gender}</td><td>${x.mbti}</td><td>${new Date(x.ts).toLocaleString()}</td>
  </tr>`).join('');
  tableWrap.innerHTML = `<div style="overflow:auto"><table class="table" style="min-width:620px">
    <thead><tr><th>姓名</th><th>学院</th><th>学号</th><th>性别</th><th>MBTI</th><th>时间</th></tr></thead>
    <tbody>${rows}</tbody>
  </table></div>`;
  return list;
}
refreshBtn.onclick = load;
exportBtn.onclick = ()=>{
  const list = load();
  const csv = ['姓名,学院,学号,性别,MBTI,时间']
    .concat(list.map(x=>[x.name,x.college,x.studentId,x.gender,x.mbti,new Date(x.ts).toLocaleString()].map(v=>`"${(v||'').toString().replaceAll('"','""')}"`).join(',')))
    .join('\n');
  const blob = new Blob([csv], {type:'text/csv;charset=utf-8'});
  const a = document.createElement('a');
  a.href = URL.createObjectURL(blob);
  a.download = 'hubu_mbti_data.csv';
  a.click();
};
makeGroupsBtn.onclick = ()=>{
  const list = load();
  const groups = makeBalancedGroups(list, 10, 5);
  renderGroups(groups);
};
function renderGroups(groups){
  groupsWrap.innerHTML = groups.map((g,i)=>{
    const rows = g.members.map(m=>`<tr><td>${m.name}</td><td>${m.gender}</td><td>${m.mbti}</td><td>${m.college}</td><td>${m.studentId}</td></tr>`).join('');
    return `<div class="card" style="margin-bottom:12px;background:#fff">
      <h3>第 ${i+1} 组（${g.members.length} 人） · 男/女：${g.members.filter(x=>x.gender==='男').length}/${g.members.filter(x=>x.gender==='女').length}</h3>
      <div style="overflow:auto">
      <table class="table" style="min-width:520px"><thead><tr><th>姓名</th><th>性别</th><th>MBTI</th><th>学院</th><th>学号</th></tr></thead><tbody>${rows}</tbody></table>
      </div>
    </div>`;
  }).join('');
}
load();
