function forumPage(topic) {
  const modules = [["strength","强度","载荷与约束如何影响应力结果？","用同一载荷比较不同约束设置，检查反力平衡，再判断应力热点是否随网格细化而移动。"],["nvh","NVH","从模态到振动与噪声","先记录频率、振型和边界，再核对激励频率与传递路径。分享结果时注明测点、方向和频率范围。"],["fatigue","疲劳","从载荷谱到疲劳寿命","梳理载荷谱、材料曲线、平均应力修正和寿命单位，说明关键位置是由应力幅还是载荷循环次数主导。"],["cfd","CFD","汽车 CFD 分析的边界条件","记录车速、流量、环境温度以及压力参考。用残差、监测量和网格对比共同判断结果是否稳定。"],["safety","安全","碰撞仿真如何核对能量与侵入","说明碰撞工况、接触和连接失效设置，核对能量平衡，并在同一测点比较侵入量及侵入速度。"],["dynamics","动力学","沿传动系统追踪扭矩与转速","从离合器或液力变矩器，经变速机构、传动轴到终传与差速器，逐级核对传动比、转速及功率。"],["optimization","优化","质量、性能与制造约束如何协调","定义目标、设计变量及约束，记录基准方案和可行性判据，并用有限元复算优化结果。"]];
  const current = modules.find(([id]) => id === topic);
  main.innerHTML = `<div class="page-intro"><h1>学习论坛</h1><p>按工程方向浏览学习主题，记录建模、验证与结果复盘。</p></div>
    <div class="forum-layout">${current ? `<p><a href="#forum">返回全部模块</a></p><article class="forum-card"><h2>${current[1]}模块</h2><h3>${current[2]}</h3><p>${current[3]}</p></article>
    <section class="forum-card"><h3>学习记录</h3><p>记录仅保存在当前浏览器。</p><form><label for="forum-note">问题或心得</label><textarea id="forum-note" required maxlength="2000" rows="4"></textarea><button class="primary" type="submit">保存记录</button><p id="forum-status" role="status"></p></form><ul id="forum-notes"></ul></section>` : `<div class="forum-grid">${modules.map(([id,name,title]) => `<a class="forum-card" href="#forum/${id}"><h2>${name}模块</h2><p>${title}</p></a>`).join('')}</div>`}</div>`;
  if (!current) return;
  const key = 'cae-forum-notes:' + current[0];
  const list = document.querySelector('#forum-notes');
  const status = document.querySelector('#forum-status');
  const input = document.querySelector('#forum-note');
  function readNotes() {
    const value = JSON.parse(localStorage.getItem(key) || '[]');
    return Array.isArray(value) ? value.filter(note => typeof note === 'string') : [];
  }
  function renderNotes(notes) {
    list.replaceChildren(...notes.map(note => {
      const item = document.createElement('li');
      item.textContent = note;
      return item;
    }));
  }
  try { renderNotes(readNotes()); } catch { status.textContent = '暂时无法读取本地记录。'; }
  input.form.onsubmit = event => {
    event.preventDefault();
    const note = input.value.trim();
    if (!note) return;
    try {
      const notes = [note, ...readNotes()].slice(0, 100);
      localStorage.setItem(key, JSON.stringify(notes));
      renderNotes(notes);
      input.value = '';
      status.textContent = '已保存。';
    } catch { status.textContent = '无法保存，请检查浏览器的存储权限。'; }
  };
}