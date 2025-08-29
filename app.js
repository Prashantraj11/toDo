// Simple interactions: hide empty summary fields, tabs, overlays, keyboard shortcut

function hideEmptySummary() {
  document.querySelectorAll('#summaryGrid .row[data-empty="true"]').forEach(el => el.remove());
}

function setupTabs() {
  const tabs = document.querySelectorAll('.tab');
  const panels = document.querySelectorAll('.panel');
  tabs.forEach(tab => {
    tab.addEventListener('click', () => {
      tabs.forEach(t => t.classList.remove('active'));
      panels.forEach(p => p.classList.remove('active'));
      tab.classList.add('active');
      const id = 'tab-' + tab.dataset.tab;
      document.getElementById(id).classList.add('active');
    });
  });
  // KPI pills jump to target tabs
  document.querySelectorAll('.kpi').forEach(k => {
    k.addEventListener('click', () => {
      const target = k.dataset.target;
      if (!target) return;
      const tabName = target.replace('tab-','');
      document.querySelectorAll('.tab').forEach(t => {
        t.classList.toggle('active', t.dataset.tab === tabName);
      });
      document.querySelectorAll('.panel').forEach(p => p.classList.remove('active'));
      document.getElementById(target).classList.add('active');
      window.scrollTo({ top: document.querySelector('.tabs').offsetTop - 64, behavior: 'smooth' });
    });
  });
}

function setupOverlays() {
  const modal = document.getElementById('modalAddJob');
  const drawer = document.getElementById('drawerLogCall');
  document.getElementById('btnAddJob').addEventListener('click', ()=> modal.classList.remove('hidden'));
  document.getElementById('btnLogCall').addEventListener('click', ()=> drawer.classList.remove('hidden'));
  document.querySelectorAll('[data-close]').forEach(btn => {
    btn.addEventListener('click', () => document.getElementById(btn.dataset.close).classList.add('hidden'));
  });
  // close on background click
  modal?.addEventListener('click', (e)=>{ if(e.target===modal) modal.classList.add('hidden'); });
  drawer?.addEventListener('click', (e)=>{ if(e.target===drawer) drawer.classList.add('hidden'); });
  // fake submit handlers
  modal?.querySelector('form')?.addEventListener('submit', (e)=>{
    e.preventDefault();
    alert('Job saved');
    modal.classList.add('hidden');
  });
  drawer?.querySelector('form')?.addEventListener('submit', (e)=>{
    e.preventDefault();
    const keepOpen = drawer.querySelector('input[type="checkbox"]').checked;
    alert('Call saved');
    if (!keepOpen) drawer.classList.add('hidden');
  });
}

function setupChips() {
  document.querySelectorAll('.chip').forEach(chip=>{
    chip.addEventListener('click', ()=>{
      const group = chip.parentElement;
      if (group?.classList.contains('chips')) {
        // exclusive in this group
        group.querySelectorAll('.chip').forEach(c=>c.classList.remove('selected'));
        chip.classList.add('selected');
      } else {
        // toggle
        chip.classList.toggle('selected');
      }
    });
  });
}

function setupSlashShortcut() {
  const search = document.getElementById('activitiesSearch');
  document.addEventListener('keydown', (e)=>{
    if (e.key === '/' && !['INPUT','TEXTAREA'].includes(document.activeElement.tagName)) {
      e.preventDefault();
      // ensure Activities tab is visible
      document.querySelector('#tab-activities')?.classList.add('active');
      document.querySelectorAll('.tab').forEach(t => {
        t.classList.toggle('active', t.dataset.tab === 'activities');
      });
      search?.focus();
    }
  });
}

document.addEventListener('DOMContentLoaded', ()=>{
  hideEmptySummary();
  setupTabs();
  setupOverlays();
  setupChips();
  setupSlashShortcut();
  // gallery lightbox: click images to preview
  const lb = document.getElementById('lightbox');
  const lbImg = document.getElementById('lightboxImg');
  const lbVid = document.getElementById('lightboxVideo');
  document.querySelectorAll('.gallery img').forEach(img=>{
    img.addEventListener('click', ()=>{
      lbImg.src = img.src;
      lbImg.style.display = 'block';
      lbVid.style.display = 'none';
      lb.classList.remove('hidden');
    });
  });
  // close on backdrop click
  lb?.addEventListener('click', (e)=>{ if(e.target===lb) lb.classList.add('hidden'); });
});