const projects = [
  { name: 'VeilOfHer', title: 'Veil of Her', type: 'Narrative action · Game development', file: 'Videos/VeilOfHerDemo.mp4', stats: [1,5,0,5,2], description: 'A story driven RPG with fast paced combat, where abilities are activated through typed commands and a plot that will leave you split.', skills: 'Unity' },
  { name: 'Whatsapp AI Chatbot', title: 'Whatsapp AI Chatbot', type: 'Conversational AI · Automation', file: 'Videos/Whatsapp AI Chatbot.mp4', stats: [5,0,0,5,5], description: 'A bilingual WhatsApp chatbot to automate customer interactions and booking processes for a tea culture business', skills: 'Meta Developer Platform, Whatsapp Cloud API, Google Calender API, Node.js, JavaScript' },
  { name: 'OpticalCharacterRecognition', title: 'Optical Character Recognition', type: 'Computer vision · AI', file: 'Videos/OpticalCharacterRecognition.mp4', stats: [4,0,0,1,5], description: 'an OCR-based solution to extract and process text from documents and images, streamlining information retrieval and reducing manual data entry.', skills: 'Optical Character Recognition, Image Processing, Text Extraction, Data Parsing, Document Digitisation, Workflow Automation.' },
  { name: 'Mars', title: 'Mars', type: 'Virtual reality · Game development', file: 'Videos/MarsDemo.mp4', stats: [3,4,5,4,1], description: 'An VR game developed for educational purposes, allowing users to experience and learn about the geology of Mars.', skills: 'VR development, Unity, Maya, Blender' },
  { name: 'CryptoCoinAutomation', title: 'Crypto Coin Automation', type: 'Automation · AI', file: 'Images/CryptoCoinAutomation (1).png', stats: [2,0,0,5,5], description: 'An automation that creates and publishes Tokens onto cryptocurrency platform Pump.fun.', skills: 'JavaScript, TypeScript, React Native, Expo, APIs, Solana' },
  { name: 'ScipoQuest', title: 'ScipoQuest', type: 'Interactive worlds · Game development', file: 'Images/ScipoQuest (1).png', stats: [4,4,0,0,1], description: 'A browser game that allows you to fight monsters with your knowledge, answer questions to defeat mythical creatures and upgrade yourself', skills: 'HTML, CSS, Javascript' }
];
const stats = ['Technical Skills','Game Development','VR Development','Management Skills','AI Skills'];
const page = document.body.dataset.page;
const asset = file => encodeURI('ShowcaseProjects/' + file);
const symbols = { home: '⌂', projects: '⚔', about: '♙', contact: '✉' };
const nav = `<aside class="sidebar"><a class="brand" href="home.html" data-route aria-label="Richard Wong home">R<span>W</span><i>PORTFOLIO</i></a><div class="nav-rule"></div><nav aria-label="Main navigation">${[['home','Home'],['projects','Projects'],['about','About Me'],['contact','Contact']].map(([id,label]) => `<a href="${id}.html" data-route class="nav-link ${page === id ? 'active' : ''}" ${page === id ? 'aria-current="page"' : ''}><span aria-hidden="true">${symbols[id]}</span>${label}</a>`).join('')}</nav><div class="sidebar-foot"><span class="diamond">◇</span><span>EVERY PROJECT<br>A NEW ADVENTURE</span></div></aside>`;
const footer = `<footer><span>© ${new Date().getFullYear()} Richard Wong</span><span>BUILT WITH CURIOSITY. PLAYED WITH PURPOSE.</span><a href="contact.html" data-route>Let’s connect</a></footer>`;
const heading = (tag, title, desc) => `<header class="page-heading"><p class="eyebrow">${tag}</p><h1>${title}</h1><p>${desc}</p></header>`;
const media = (p, controls = true) => p.file.endsWith('.mp4') ? `<video src="${asset(p.file)}#t=0.5" ${controls ? 'controls' : 'muted'} playsinline preload="metadata" aria-label="${p.title} project demo"></video>` : `<img src="${asset(p.file)}" alt="${p.title} project screenshot">`;
let content = '';
if (page === 'landing') {
  content = `<main class="landing"><div class="ambient" aria-hidden="true"></div><div class="landing-top"><span>RICHARD WONG</span><span>DEVELOPER PORTFOLIO</span></div><div class="landing-content"><div class="crest" aria-hidden="true">R<span>W</span></div><p class="eyebrow">Richard Wong Zhi Hui</p><h1>Not every idea <br><em>stays an idea.</em></h1><p>Games. Virtual worlds. Automation and Artificial Intelligence<br></p><a class="rpg-button start-button" href="home.html" data-route><span aria-hidden="true">✦</span> Start Game <span aria-hidden="true">✦</span></a><div class="start-note">Not a real game-just brings you to my portfolio</div></div><div class="landing-bottom"><span>GAME DEVELOPMENT · VR · AI</span><span>IMAGINED & CREATED BY RICHARD WONG</span></div></main>`;
} else if (page === 'home') {
  content = `<main class="home-main"><section class="video-hero" aria-label="Veil of Her featured project"><div id="hero-player"></div><div class="hero-shade"></div><div class="hero-top"><span class="eyebrow">RICHARD WONG / DEVELOPER</span><span class="feature-label">FEATURED PROJECT</span></div><div class="hero-caption"><p class="eyebrow">A STORY WORTH FIGHTING FOR</p><h1>Veil of <em>Her</em></h1><p>Uncover the story. Enter the fight.</p></div></section><section class="home-intro"><div><p>In Veil of Her, the story doesn’t stop when combat begins.</p><p>Explore, discover, and fight your way through a narrative-driven world where every encounter brings you closer to the truth.</p></div><div class="video-actions"><button id="replay" class="small-button">↻ Replay film</button><button id="sound" class="small-button" aria-pressed="false">Enable sound</button><a class="text-link" href="https://www.youtube.com/watch?v=MnOcFnLkzV8" target="_blank" rel="noopener noreferrer">Watch on YouTube</a></div></section><section class="home-projects"><div class="section-heading"><div><p class="eyebrow">THE QUEST LOG</p><h2>Projects</h2></div><span>6 PROJECTS · ENDLESS POSSIBILITIES</span></div><a href="projects.html" data-route class="project-preview panel" aria-label="Explore all projects"><div id="carousel-media" class="carousel-media"></div><div class="preview-shade"></div><div class="preview-copy"><span class="eyebrow">EXPLORE MY WORK</span><h3 id="carousel-title"></h3><p id="carousel-type"></p></div><div id="carousel-progress" class="carousel-progress" aria-hidden="true"></div></a><div class="carousel-footer"><span>GAME DEVELOPMENT / VIRTUAL REALITY / ARTIFICIAL INTELLIGENCE</span><button id="pause-carousel" class="small-button" aria-pressed="false">Pause slideshow</button></div></section></main>`;
} else if (page === 'projects') {
  content = `<main class="page-main">${heading('THE QUEST LOG', 'Choose your <em>quest.</em>')}<section class="quest-panel panel" aria-label="Project selector"><div class="quest-list"><div class="panel-label">AVAILABLE QUESTS <span>06</span></div><div role="tablist" aria-label="Projects" aria-orientation="vertical">${projects.map((p,i) => `<button role="tab" id="quest-tab-${i}" aria-controls="quest-content" aria-selected="${i === 0}" tabindex="${i === 0 ? 0 : -1}" data-project="${i}" class="quest-tab ${i === 0 ? 'selected' : ''}"><span class="quest-number">0${i+1}</span><span>${p.name}</span><span class="quest-mark" aria-hidden="true">◇</span></button>`).join('')}</div><div class="quest-list-foot">✧<p>Choose a quest.<br>Click Select to discover what went into it.</p></div></div><div id="quest-content" class="quest-content" role="tabpanel" aria-labelledby="quest-tab-0" tabindex="0"></div></section><section class="quest-details"><div class="section-heading"><div><p class="eyebrow">BEHIND THE BUILD</p><h2>Quest chronicles</h2></div><span>THE DETAILS OF EACH ADVENTURE</span></div>${projects.map((p,i) => `<article id="project-${i}" class="detail-card panel" tabindex="-1"><div class="detail-index">0${i+1}<span>QUEST</span></div><div class="detail-content"><p class="eyebrow">${p.name}</p><h3>Title</h3><p class="project-detail-title">${p.title}</p><h3>Description</h3><p>${p.description}</p><h3>Skills utilised</h3><p>${p.skills}</p></div></article>`).join('')}</section></main>`;
} else if (page === 'about') {
  content = `<main class="page-main">${heading('MEET THE PLAYER', 'The developer<br>behind the <em>worlds.</em>', 'Richard Wong · Games, virtual reality & AI')}<section class="about-layout"><div class="portrait panel"><img src="developer.png" alt="Richard’s chosen developer avatar: a wide-eyed owl"><div class="portrait-label"><span>RICHARD WONG</span><small>DEVELOPER / CREATOR</small></div></div><div class="bio"><p class="eyebrow">THE PROFESSIONAL</p><h2>Curiosity is my<br>starting skill.</h2><p>My work explores the intersection of interactive experiences and intelligent systems. From the narrative-driven world of Veil of Her to the virtual reality experience of Mars and the game development of ScipoQuest, I’m interested in how technology can bring ideas to life.</p><p>That curiosity extends to practical AI and automation. My portfolio includes a WhatsApp AI chatbot, optical character recognition, and cryptocurrency automation, reflecting an interest in both creative experiences and useful tools.</p><p>Across these projects, I explore technical development, game and VR design, AI, and project management—building a broader toolkit with every new challenge.</p><div class="skill-tags"><span>GAME DEVELOPMENT</span><span>VIRTUAL REALITY</span><span>ARTIFICIAL INTELLIGENCE</span></div></div></section><section class="personal panel"><p class="eyebrow">BEYOND THE KEYBOARD</p><h2>The personal side quest.</h2><p><mark>[Tell visitors a little about yourself outside of development. What games, hobbies, people, or experiences inspire you? Share a favourite story or what you’re looking forward to learning next.]</mark></p><a href="contact.html" data-route class="rpg-button">Let’s connect <span>✦</span></a></section></main>`;
} else if (page === 'contact') {
  content = `<main class="page-main contact-main">${heading('START A CONVERSATION', 'You can<br>start with hello', 'Have an idea, an opportunity, or a shared interest? Let’s connect.')}<section class="contact-panel panel"><div class="contact-emblem" aria-hidden="true">✉<span>THE MESSAGE BOARD</span></div><div class="contact-links"><a href="https://www.linkedin.com/in/richard-wong-a4b199251/" target="_blank" rel="noopener noreferrer" data-route><span class="contact-icon">in</span><span><small>CONNECT PROFESSIONALLY</small><strong>LinkedIn</strong><span>Richard Wong</span></span><span class="contact-spark">✦</span></a><a href="https://github.com/officiallyrichard" target="_blank" rel="noopener noreferrer" data-route><span class="contact-icon">⌘</span><span><small>EXPLORE THE CODE</small><strong>GitHub</strong><span>@officiallyrichard</span></span><span class="contact-spark">✦</span></a><a href="mailto:officiallyrichard@gmail.com"><span class="contact-icon">@</span><span><small>SEND A MESSAGE</small><strong>Email</strong><span>officiallyrichard@gmail.com</span></span><span class="contact-spark">✦</span></a></div></section><p class="contact-signoff">The next chapter could be something we build together.</p></main>`;
}
document.getElementById('app').innerHTML = page === 'landing' ? content : `${nav}<div class="site-content">${content}${footer}</div>`;
document.body.insertAdjacentHTML('afterbegin','<a class="skip-link" href="#main-content">Skip to content</a>');
document.querySelector('main').id = 'main-content';
document.querySelectorAll('a[href^="https://"]').forEach(link => link.setAttribute('data-route', ''));

// Clone the activated control into two diagonal pieces, then scale both toward the viewer.
let transitioning = false;
document.addEventListener('click', async event => {
  const link = event.target.closest('a[data-route]');
  if (!link || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey || event.button !== 0) return;
  event.preventDefault();
  if (transitioning) return;
  transitioning = true;
  const external = link.target === '_blank';
  const destination = external ? window.open('about:blank', '_blank') : null;
  if (destination) destination.opener = null;
  if (!matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const rect = link.getBoundingClientRect();
    const overlay = document.createElement('div');
    overlay.className = 'transition-overlay';
    overlay.setAttribute('aria-hidden', 'true');
    overlay.style.setProperty('--transition-x', `${rect.left + rect.width / 2}px`);
    overlay.style.setProperty('--transition-y', `${rect.top + rect.height / 2}px`);
    const scale = Math.max(innerWidth / Math.max(rect.width,1), innerHeight / Math.max(rect.height,1)) * 3.5;
    for (const side of ['upper','lower']) {
      const half = document.createElement('div');
      half.className = `slice-half ${side}`;
      Object.assign(half.style, { left: `${rect.left}px`, top: `${rect.top}px`, width: `${rect.width}px`, height: `${rect.height}px`, '--slice-scale': scale });
      const copy = link.cloneNode(true);
      const originals = [link, ...link.querySelectorAll('*')];
      const copies = [copy, ...copy.querySelectorAll('*')];
      originals.forEach((original, index) => {
        const style = getComputedStyle(original);
        for (const property of style) copies[index].style.setProperty(property, style.getPropertyValue(property));
        copies[index].removeAttribute('id');
        if (original.tagName === 'VIDEO' && original.readyState >= 2) {
          const canvas = document.createElement('canvas');
          canvas.width = original.videoWidth; canvas.height = original.videoHeight;
          canvas.getContext('2d').drawImage(original, 0, 0);
          canvas.style.cssText = copies[index].style.cssText;
          copies[index].replaceWith(canvas);
        }
      });
      Object.assign(copy.style, { position: 'absolute', inset: '0', margin: '0', width: '100%', height: '100%', transform: 'none' });
      copy.removeAttribute('href');
      half.append(copy);
      overlay.append(half);
    }
    overlay.insertAdjacentHTML('beforeend','<div class="slice-flash"></div>');
    document.body.classList.add('is-transitioning');
    document.body.append(overlay);
    await new Promise(resolve => setTimeout(resolve, 850));
    if (external) setTimeout(() => { overlay.remove(); document.body.classList.remove('is-transitioning'); }, 150);
  }
  if (external) { if (destination) destination.location.href = link.href; else location.href = link.href; transitioning = false; }
  else location.href = link.href;
});
window.addEventListener('pageshow', () => { document.querySelectorAll('.transition-overlay').forEach(el => el.remove()); document.body.classList.remove('is-transitioning'); transitioning = false; });

if (page === 'projects') {
  function selectProject(index, focus = false) {
    const project = projects[index];
    document.querySelectorAll('.quest-tab').forEach((tab,i) => { tab.classList.toggle('selected', i === index); tab.setAttribute('aria-selected', i === index); tab.tabIndex = i === index ? 0 : -1; if (focus && i === index) tab.focus(); });
    const panel = document.getElementById('quest-content');
    panel.setAttribute('aria-labelledby', `quest-tab-${index}`);
    panel.innerHTML = `<div class="quest-media">${media(project)}</div><div class="quest-info"><div class="quest-title"><div><p class="eyebrow">${project.type}</p><h2>${project.title}</h2></div><span class="quest-level">0${index+1}<small>PROJECT</small></span></div><div class="stats">${stats.map((stat,i) => `<div class="stat"><span>${stat}</span><div class="stat-bar" role="meter" aria-label="${stat}" aria-valuemin="0" aria-valuemax="5" aria-valuenow="${project.stats[i]}">${Array.from({length:5},(_,n) => `<i class="${n < project.stats[i] ? 'filled' : ''}"></i>`).join('')}</div><strong>${project.stats[i]}<span>/5</span></strong></div>`).join('')}</div><button class="rpg-button select-project" data-detail="${index}">Select <span>✦</span></button></div>`;
  }
  document.querySelectorAll('.quest-tab').forEach((tab,index) => {
    tab.addEventListener('click', () => selectProject(index));
    tab.addEventListener('keydown', event => { let next; if (event.key === 'ArrowDown') next = (index+1)%6; if (event.key === 'ArrowUp') next = (index+5)%6; if (event.key === 'Home') next=0; if(event.key === 'End') next=5; if(next !== undefined) { event.preventDefault(); selectProject(next,true); } });
  });
  document.addEventListener('click', event => { const button = event.target.closest('[data-detail]'); if (button) { const target = document.getElementById(`project-${button.dataset.detail}`); target.scrollIntoView({ behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth', block: 'start' }); target.focus({preventScroll:true}); } });
  selectProject(0);
}

if (page === 'home') {
  let player;
  window.onYouTubeIframeAPIReady = () => {
    player = new YT.Player('hero-player', { videoId: 'MnOcFnLkzV8', playerVars: { autoplay: 1, mute: 1, loop: 0, controls: 1, playsinline: 1, rel: 0, origin: location.origin }, events: { onReady: event => { event.target.mute(); event.target.playVideo(); }, onStateChange: event => { if(event.data === 0) document.getElementById('replay').textContent = '↻ Play again'; } } });
  };
  const script = document.createElement('script'); script.src = 'https://www.youtube.com/iframe_api'; document.head.append(script);
  document.getElementById('replay').addEventListener('click', () => { if (player?.seekTo) { player.seekTo(0); player.playVideo(); } });
  document.getElementById('sound').addEventListener('click', event => { if (!player?.isMuted) return; const muted = player.isMuted(); muted ? player.unMute() : player.mute(); event.target.textContent = muted ? 'Mute sound' : 'Enable sound'; event.target.setAttribute('aria-pressed', muted); });
  // Paused, muted video frames provide real project previews without downloading entire demos.
  let current = 0, paused = matchMedia('(prefers-reduced-motion: reduce)').matches;
  const preview = document.getElementById('carousel-media');
  preview.innerHTML = projects.map((p,i) => `<div class="carousel-slide ${i === 0 ? 'visible' : ''}">${media(p,false)}</div>`).join('');
  preview.querySelectorAll('video').forEach(video => video.addEventListener('loadedmetadata', () => { if(video.duration > 2) video.currentTime = Math.min(4, video.duration / 3); }, {once:true}));
  function showSlide() { document.querySelectorAll('.carousel-slide').forEach((el,i) => el.classList.toggle('visible', i === current)); document.getElementById('carousel-title').textContent = projects[current].title; document.getElementById('carousel-type').textContent = projects[current].type; document.getElementById('carousel-progress').innerHTML = projects.map((_,i) => `<i class="${i === current ? 'current' : ''}"></i>`).join(''); }
  showSlide();
  setInterval(() => { if(!paused && !document.hidden) { current = (current+1)%projects.length; showSlide(); } },5000);
  const pause = document.getElementById('pause-carousel');
  function updatePause() { pause.textContent = paused ? 'Resume slideshow' : 'Pause slideshow'; pause.setAttribute('aria-pressed', paused); }
  updatePause(); pause.addEventListener('click', () => { paused = !paused; updatePause(); });
}
