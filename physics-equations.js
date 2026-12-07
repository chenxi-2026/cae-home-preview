function mountPhysicsEquations() {
  const section = document.createElement('section');
  section.id = 'physics-equations';
  section.style.cssText = 'margin:2rem 0;scroll-margin-top:100px';
  section.setAttribute('aria-labelledby','physics-equations-title');
  section.innerHTML = '<h2 id="physics-equations-title" tabindex="-1">06/物理常见方程</h2><figure style="margin:1rem 0"><img src="physics-motion.png" width="724" height="1204" loading="lazy" style="display:block;max-width:100%;height:auto" alt="直线运动与旋转运动公式对照，包括速度、加速度、转动惯量、动量、力矩、牛顿第二定律、功、功率、动能和匀加速运动。"></figure>';
  document.querySelector('main').append(section);
  const shortcut = document.createElement('button');
  shortcut.type = 'button';
  shortcut.className = 'chip';
  shortcut.textContent = '06/物理常见方程';
  shortcut.onclick = () => {
    section.querySelector('h2').focus({preventScroll:true});
    section.scrollIntoView({behavior:'smooth',block:'start'});
  };
  document.querySelector('.page-intro .tools-shortcuts').append(shortcut);
}