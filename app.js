const $ = (s, root=document) => root.querySelector(s);
const $$ = (s, root=document) => [...root.querySelectorAll(s)];
const commands = [
  ['/help','Display all available commands.'],['/menu','Open the main navigation.'],['/code','Generate a code solution from a specification.'],['/debug','Investigate an error and suggest a fix.'],['/explain','Explain code, concepts or architecture.'],['/optimize','Review code for performance improvements.'],['/review','Review code quality and maintainability.'],['/build','Plan and start a development project.'],['/status','Display the current workspace status.'],['/reset','Reset dashboard selections.']
];
const languages = ['Python','JavaScript','HTML / CSS','C#','Unity','Android','API development','Architecture'];
const tools = [
  ['⌁','Code generator','Create a structured implementation from a clear specification.','Write a complete code implementation for this specification: [describe your feature]. Include files, setup and tests.'],
  ['⚒','Bug analyzer','Organize an error report and identify likely causes.','Help debug this issue. Expected behavior: [ ]. Actual behavior: [ ]. Error and relevant code: [ ]. Explain the cause and propose a safe fix.'],
  ['▧','UI architect','Plan a clear, accessible application interface.','Act as a UI architect. Design a responsive interface for [project]. Include page structure, components, states and accessibility considerations.'],
  ['▤','File planner','Create a maintainable project folder structure.','Plan a maintainable folder and file structure for [project and stack]. Explain the purpose of each important file.'],
  ['◷','Performance analyzer','Review performance concerns and measurement ideas.','Review this code or architecture for performance. Identify likely bottlenecks, how to measure them and prioritized improvements: [paste code/details].'],
  ['≡','Documentation writer','Draft setup instructions and technical documentation.','Write clear technical documentation for [project], including overview, requirements, installation, configuration and usage.']
];
const security = [
  ['Secure coding','Use established libraries, safe defaults and clear error handling.'],
  ['Permission reviews','Grant only the minimum access needed and review it periodically.'],
  ['Input validation','Validate input at trust boundaries and encode output for its context.'],
  ['Dependency auditing','Keep dependencies updated and review their source and licenses.'],
  ['Privacy protection','Avoid logging secrets and collect only data the app needs.'],
  ['Authorized security testing','Test only systems you own or have explicit permission to assess.']
];
const terms = [
  ['01. Authorized usage','Use this workspace for lawful development and systems you own or have permission to test. Do not use it to access accounts, devices or services without authorization.'],
  ['02. Privacy','Do not paste passwords, API keys, private tokens or sensitive personal information into prompts or project notes.'],
  ['03. Responsible development','Review generated code, test changes and consider security, accessibility and real-world impact before deployment.'],
  ['04. Intellectual property','Respect copyright, software licenses, trademarks and the rights of other developers.'],
  ['05. Accountability','You are responsible for reviewing code and confirming that your use complies with applicable rules and permissions.']
];
let selectedCommand = '/help';
let selectedLanguage = 'Python';
let toastTimer;
function toast(message){const el=$('#toast');el.textContent=message;el.classList.add('show');clearTimeout(toastTimer);toastTimer=setTimeout(()=>el.classList.remove('show'),2300)}
function showPage(name){
  const valid=['dashboard','commands','lab','tools','security','terms','settings','about'];
  if(!valid.includes(name)) return;
  $$('.page').forEach(p=>p.classList.toggle('active',p.id===`page-${name}`));
  $$('.nav-item').forEach(b=>b.classList.toggle('active',b.dataset.page===name));
  $('#crumb').textContent=name.replace('-',' ').toUpperCase();
  localStorage.setItem('cart3r-page',name);
  $('#sidebar').classList.remove('open');
  window.scrollTo({top:0,behavior:'smooth'});
}
$('#navigation').addEventListener('click',e=>{const b=e.target.closest('[data-page]');if(b)showPage(b.dataset.page)});
document.addEventListener('click',e=>{const b=e.target.closest('[data-go]');if(b)showPage(b.dataset.go)});
$('#mobileMenu').addEventListener('click',()=>$('#sidebar').classList.toggle('open'));
function renderCommands(filter=''){
  const list=$('#commandList');list.innerHTML='';
  const filtered=commands.filter(([cmd,desc])=>(cmd+' '+desc).toLowerCase().includes(filter.toLowerCase()));
  $('#resultCount').textContent=`${filtered.length} COMMAND${filtered.length===1?'':'S'}`;
  if(!filtered.length){list.innerHTML='<div class="hint">No commands match your search.</div>';return}
  filtered.forEach(([cmd,desc])=>{const row=document.createElement('button');row.className='command-row'+(cmd===selectedCommand?' selected':'');row.innerHTML=`<span><b></b><small></small></span><span class="chev">›</span>`;row.querySelector('b').textContent=cmd;row.querySelector('small').textContent=desc;row.addEventListener('click',()=>selectCommand(cmd));list.append(row)});
}
function selectCommand(cmd){selectedCommand=cmd;const item=commands.find(c=>c[0]===cmd);$('#selectedCommand').textContent=cmd;$('#selectedDescription').textContent=item?item[1]:'';renderCommands($('#commandSearch').value)}
$('#commandSearch').addEventListener('input',e=>renderCommands(e.target.value));
async function copyText(text){try{await navigator.clipboard.writeText(text);toast('Copied to clipboard')}catch{const ta=document.createElement('textarea');ta.value=text;document.body.append(ta);ta.select();document.execCommand('copy');ta.remove();toast('Copied to clipboard')}}
$('#copyCommand').addEventListener('click',()=>copyText(selectedCommand));
function renderLanguages(){const grid=$('#languageGrid');languages.forEach(lang=>{const b=document.createElement('button');b.className='language-choice'+(lang===selectedLanguage?' selected':'');b.textContent=lang;b.addEventListener('click',()=>{selectedLanguage=lang;renderLanguages()});grid.append(b)})}
$('#generateBrief').addEventListener('click',()=>{
  const name=$('#projectName').value.trim()||'Untitled project';
  const description=$('#projectDescription').value.trim();
  if(!description){toast('Please describe your project first');$('#projectDescription').focus();return}
  const text=`CART3R.JAILBREAK — PROJECT BRIEF\n\nProject: ${name}\nTechnology: ${selectedLanguage}\n\nGoal\n${description}\n\nSuggested next steps\n1. Confirm the core requirements and target users.\n2. Create a small working prototype.\n3. Add input validation and useful error handling.\n4. Test the main user flows.\n5. Document setup and deployment.\n\nNote: This brief is generated locally in your browser. It does not create project files automatically.`;
  $('#briefText').textContent=text;$('#briefOutput').hidden=false;toast('Project brief generated');
});
$('#copyBrief').addEventListener('click',()=>copyText($('#briefText').textContent));
function renderTools(){tools.forEach(([icon,name,desc,prompt])=>{const b=document.createElement('button');b.className='tool-card';b.innerHTML='<div class="tool-icon"></div><b></b><p></p><span> COPY WORKFLOW ↗</span>';b.querySelector('.tool-icon').textContent=icon;b.querySelector('b').textContent=name;b.querySelector('p').textContent=desc;b.addEventListener('click',()=>copyText(prompt));$('#toolGrid').append(b)})}
function renderSecurity(){security.forEach(([name,desc],i)=>{const label=document.createElement('label');label.className='check-item';label.innerHTML=`<input type="checkbox" data-check="${i}"><span><b></b><small></small></span>`;label.querySelector('b').textContent=name;label.querySelector('small').textContent=desc;$('#securityChecklist').append(label)})}
function renderTerms(){terms.forEach(([title,desc])=>{const article=document.createElement('article');article.className='term';const h=document.createElement('h3');h.textContent=title;const p=document.createElement('p');p.textContent=desc;article.append(h,p);$('#termsList').append(article)})}
$$('[data-accent]').forEach(btn=>btn.addEventListener('click',()=>setAccent(btn.dataset.accent)));
function setAccent(value){document.body.classList.remove('accent-bright','accent-deep');if(value==='bright')document.body.classList.add('accent-bright');if(value==='deep')document.body.classList.add('accent-deep');$$('[data-accent]').forEach(b=>b.classList.toggle('selected',b.dataset.accent===value));localStorage.setItem('cart3r-accent',value)}
$('#resetSettings').addEventListener('click',()=>{setAccent('crimson');showPage('dashboard');toast('Settings restored')});
function updateClock(){const now=new Date();$('#clock').textContent=now.toLocaleTimeString('tr-TR',{hour12:false})}
renderCommands();selectCommand('/help');renderLanguages();renderTools();renderSecurity();renderTerms();
setAccent(localStorage.getItem('cart3r-accent')||'crimson');
showPage(localStorage.getItem('cart3r-page')||'dashboard');
updateClock();setInterval(updateClock,1000);
