const device=document.getElementById('device');
const home=document.getElementById('home');
const page=document.getElementById('page');
const content=document.getElementById('pageContent');
const title=document.getElementById('pageTitle');
const quick=document.getElementById('quickPanel');
const toast=document.getElementById('toast');
let toastTimer;
const palettes={violet:'#a78bfa',blue:'#69a7ff',mint:'#64d9bd',rose:'#ff83ad',amber:'#f3bd63'};
function notify(message){toast.textContent=message;toast.classList.remove('hidden');clearTimeout(toastTimer);toastTimer=setTimeout(()=>toast.classList.add('hidden'),1900)}
function time(){const d=new Date();return d.toLocaleTimeString([], {hour:'numeric',minute:'2-digit'});}
function updateClock(){const t=time();document.getElementById('clock').textContent=t;document.getElementById('bigClock').textContent=t;document.getElementById('quickTime').textContent=t;document.getElementById('dateLine').textContent=new Date().toLocaleDateString([], {weekday:'long',month:'long',day:'numeric'});}
updateClock();setInterval(updateClock,15000);
function row(name,description,control){return '<div class="setting-row"><div><strong>'+name+'</strong><small>'+description+'</small></div>'+control+'</div>'}
function openPage(which){
 home.classList.add('hidden');page.classList.remove('hidden');
 const pages={
 settings:['Settings',`<div class="section-label">SYSTEM</div>
 ${row('Display','Brightness, appearance, and screen behavior','<span>›</span>')}
 ${row('Sound & vibration','Audio and feedback controls','<span>›</span>')}
 ${row('Privacy','Permissions and privacy dashboard','<span>›</span>')}
 ${row('Security','Device protection and app security','<span>›</span>')}
 <div class="section-label">ADVANCED</div>
 ${row('Developer options','Advanced debugging controls','<input type="checkbox" aria-label="Developer options">')}
 ${row('Background activity','Review app activity controls','<span>›</span>')}`],
 customize:['Personalize',`<div class="section-label">ACCENT COLOR</div><div class="setting-row"><div><strong>Choose your accent</strong><small>Changes the system highlight color.</small></div><div class="swatches">${Object.entries(palettes).map(([n,c])=>'<button class="swatch '+(getComputedStyle(device).getPropertyValue('--accent').trim()===c?'selected':'')+'" data-color="'+n+'" style="background:'+c+'" aria-label="'+n+'"></button>').join('')}</div></div>
 <div class="section-label">APPEARANCE</div>
 ${row('Light appearance','Switch between light and dark surfaces','<input id="lightMode" type="checkbox" '+(device.classList.contains('light')?'checked':'')+'>')}
 ${row('Interface density','Adjust spacing across the interface','<select id="density"><option>Comfortable</option><option>Compact</option><option>Spacious</option></select>')}
 ${row('Animations','Interface motion effects','<input id="animations" type="checkbox" checked>')}
 <button class="action" id="resetTheme">Reset appearance</button>`],
 tools:['Power Tools',`<div class="info-card"><strong>Advanced device controls</strong><p>These are UI concepts for the prototype. Real system-level access will require Android platform integration and appropriate permissions.</p></div>
 <div class="section-label">DIAGNOSTICS</div>
 ${row('Device information','View hardware and software details','<span>›</span>')}
 ${row('Storage analyzer','Explore storage usage','<span>›</span>')}
 ${row('Network monitor','Review network activity','<span>›</span>')}
 ${row('Process viewer','Inspect running processes','<span>›</span>')}
 <button class="action" id="demoScan">Run demo diagnostics</button>`],
 about:['About CarsonOS',`<div class="info-card"><strong>CarsonOS-Mobile</strong><p>CarsonUI interactive prototype<br>Version 0.1.0 • AOSP-based concept</p><p>Built as a lightweight web prototype. It is not an Android system image and does not control device hardware.</p></div>
 <div class="section-label">PROJECT</div>
 ${row('Platform','Android Open Source Project','<strong>AOSP</strong>')}
 ${row('Design focus','Customization and power-user controls','<strong>CarsonUI</strong>')}
 ${row('Build status','Interface prototype','<strong>Preview</strong>')}`]
 };
 const [heading,html]=pages[which]||pages.settings;title.textContent=heading;content.innerHTML=html;
 content.querySelectorAll('[data-color]').forEach(b=>b.addEventListener('click',()=>setAccent(palettes[b.dataset.color],b)));
 const light=document.getElementById('lightMode');if(light)light.addEventListener('change',()=>{device.classList.toggle('light',light.checked);notify(light.checked?'Light appearance enabled':'Dark appearance enabled')});
 const density=document.getElementById('density');if(density)density.addEventListener('change',()=>{device.dataset.density=density.value.toLowerCase();notify(density.value+' density selected')});
 const animations=document.getElementById('animations');if(animations)animations.addEventListener('change',()=>{device.classList.toggle('no-motion',!animations.checked);notify('Animation preference updated')});
 const reset=document.getElementById('resetTheme');if(reset)reset.addEventListener('click',()=>{device.classList.remove('light');setAccent(palettes.violet);openPage('customize');notify('Appearance reset')});
 const scan=document.getElementById('demoScan');if(scan)scan.addEventListener('click',()=>notify('Demo diagnostics complete'));
}
function setAccent(color,button){device.style.setProperty('--accent',color);device.style.setProperty('--accent2',color);if(button){content.querySelectorAll('.swatch').forEach(x=>x.classList.remove('selected'));button.classList.add('selected')}notify('Accent color updated')}
document.querySelectorAll('[data-page]').forEach(b=>b.addEventListener('click',()=>openPage(b.dataset.page)));
document.getElementById('backHome').addEventListener('click',()=>{page.classList.add('hidden');home.classList.remove('hidden')});
document.getElementById('quickOpen').addEventListener('click',()=>quick.classList.remove('hidden'));
document.getElementById('quickClose').addEventListener('click',()=>quick.classList.add('hidden'));
document.querySelectorAll('[data-toggle]').forEach(b=>b.addEventListener('click',()=>{b.classList.toggle('active');notify(b.dataset.toggle+' '+(b.classList.contains('active')?'on':'off'))}));
document.getElementById('brightness').addEventListener('input',e=>{device.style.filter='brightness('+e.target.value+'%)'});
