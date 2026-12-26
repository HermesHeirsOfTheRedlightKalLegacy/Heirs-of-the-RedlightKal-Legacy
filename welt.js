'use strict';
(() => {
  const root = document.documentElement;
  const imageURL = name => 'assets/' + name + '.webp';
  const $ = (selector, container = document) => container.querySelector(selector);
  const $$ = (selector, container = document) => [...container.querySelectorAll(selector)];
  const toggle = (buttons, active) => buttons.forEach(el => el.setAttribute('aria-pressed', String(el === active)));
  const on = (el, yes) => el.setAttribute('aria-expanded', String(yes));
  const isExpanded = el => el.getAttribute('aria-expanded') === 'true';
  const english = {
    skip: 'Skip to content', navigation: 'Main navigation', menu: 'Menu', language: 'Choose a language',
    start: 'Home', world: 'World', classes: 'Classes', story: 'Chronicle', gallery: 'Gallery',
    explore: 'Explore the world', read: 'Read the story', selectGod: 'Change the featured deity',
    discord: 'Join our Discord', channel:'Updates for members', top:'Back to top',
    systems:'Features', bench:'Behind the scenes', topics:'Showroom topics', weather:'Citadel weather',
    gear:'Gear', weapons:'Weapons', interface:'HUD styles', enlarge:'Enlarge preview', sun:'Sun', snow:'Snow',
    split:'Share of the sunny view', variants:'Preview variants', original:'View Discord post',
    curated:'Selected posts from our Discord, illustrated with artwork and images from development.',
    toRelease:'The road to release', roadOriginal:'Original plan from 12 November 2026',
    roadIntro:'The original Discord roadmap takes us from reconstruction to release in eight steps. Some stages overlap. A release date has yet to be announced.',
    jumpStatus:'See what’s in the game', testBuild:'PC · Development build', featuresHeading:'Systems & features',
    search:'Search features', filter:'Development status', ready:'In the build', planned:'Planned',
    clear:'Clear search', player:'Game account', signUp:'Create game account', signIn:'Sign in',
    benefit:'Your game ID works here too. Sign in to view your characters, classes and levels.',
    notOpen:'Public registration and sign-in are closed for now. When access opens, you’ll be able to view your characters here with your game ID.',
    join:'Join our Discord',
    vpnOnly:'Test access by invitation. Turn on Radmin VPN first. You need the invitation code from the team to register.',
    getGame:'Download the game', dlLabel:'Development build for Windows', dlHead:'Download the game',
    dlCopy:'One file contains the complete game. The updater fetches the latest changes when you first start it.',
    dlButton:'Download · 7z · 1.7 GB',
    dlStep1:'Extract the file with 7-Zip. You need about 8 GB of free space.',
    dlStep2:'During testing, the server runs over Radmin VPN. You get network access and an invitation code from the team.',
    dlStep3:'Connect to the VPN, create your game account in the user panel below and run “Redlight Resurrected spielen.cmd”.',
    dlTool:'Get 7-Zip',
    worldHead: 'Citadel of the Three Flames',
    worldCopy: 'The fleet lands in the west. The army waits in the east. The betrayal begins within the walls.',
    city: 'The Citadel', coast: 'The Western Shore', bridge: 'The Eastern Bridge',
    levels: 'Levels 1 to 30', mainCount: '10 main quests', sideCount: '7 side quests', endCount: '3 endings',
    classesHead: 'Choose your class',
    storyLabel: 'Chronicle of the Returning', storyHead: 'The Tenth Stroke',
    storyText: 'At the third toll, the smith sets a rivet. At the sixth, he turns the shield. At the ninth, he holds his hammer in midair. In the pause he usually hears the sea. Today he hears a tenth toll.',
    storyText2: 'You wake beside Eleni. A single coal still glows beneath a breadbasket. A boy shivers by the hearth. Outside, the guards call for wood to run the pumps. There is only enough dry wood for one fire.',
    choose: 'Who gets the firewood?', firstChoice: 'Keep it at the hearth', secondChoice: 'Take it to the guards', again: 'Read the other path',
    galleryCopy: 'Siege concept art and illustrations of the gods from Kal Legacy.',
    eleni: 'Eleni holds out a lantern.', close: 'Close', next: 'Next', prev: 'Previous'
  };
  const people = {
    athene: {name:['Athene','Athena'], line:[
      ['Neun Schläge rufen die Wache.', 'Der zehnte öffnet dem Feind das Tor.'],
      ['Nine strokes call the watch.', 'The tenth opens the gate to the enemy.']]},
    zeus: {name:['Zeus','Zeus'], line:[
      ['Neun Männer hielten den Damm.', 'Warum kam die Ablösung nie?'],
      ['Nine men held the dam.', 'Why did their relief never come?']]},
    poseidon: {name:['Poseidon','Poseidon'], line:[
      ['Zwei Lichter weisen den Schiffen den Weg.', 'Heute brennen sie an der falschen Mole.'],
      ['Two lights guide the ships home.', 'Tonight they shine from the wrong pier.']]},
    hades: {name:['Hades','Hades'], line:[
      ['Neun Männer sollen heimkehren.', 'Welchen Preis verlangt Hades dafür?'],
      ['Nine men are to come home.', 'What will Hades demand in return?']]}
  };
  const spirits = {
    knight: [
      ['Der goldene Löwe', 'Wenn am Tor die erste Reihe bricht, stehst du in der Lücke. Als Knight kämpfst du im Nahkampf und hältst Gegner von deinen Gefährten fern.', 'Goldener Löwengeist mit rotem Umhang'],
      ['The Golden Lion', 'When the front line breaks at the gate, you step into the breach. As a Knight, you fight up close and keep enemies away from your companions.', 'Golden lion spirit in a red cloak']],
    archer: [
      ['Der Wächterfalke', 'Über den Dächern der Stadt hast du freie Sicht auf die Brücke. Als Archer wählst du dein Ziel aus der Ferne und setzt den ersten Schuss, bevor es die Mauer erreicht.', 'Wächterfalke mit grünem und goldenem Gefieder'],
      ['The Watchful Falcon', 'From the rooftops you have a clear view of the bridge. As an Archer, pick out a target from afar and loose your first arrow before it reaches the wall.', 'Guardian falcon with green and gold feathers']],
    mage: [
      ['Der himmlische Phönix', 'In der engen Gasse steht die Legion dicht an dicht. Als Mage triffst du mit Eiszaubern mehrere Gegner und kannst verletzten Gefährten mit Heilmagie zur Seite stehen.', 'Ein Phönix aus blauem Feuer und Gold'],
      ['The Celestial Phoenix', 'The legion crowds into a narrow alley. As a Mage, you can strike several enemies at once with ice magic or use healing spells to aid your wounded companions.', 'A phoenix of blue fire and gold']],
    thief: [
      ['Der Schattenpanther', 'Ein Augenblick genügt, wenn die Wache den Blick abwendet. Als Thief suchst du die Lücke in der Verteidigung und schlägst mit zwei Klingen aus nächster Nähe zu.', 'Ein Panther zwischen violetten Nebelschleiern'],
      ['The Shadow Panther', 'A moment is all you need when a guard looks away. As a Thief, find an opening in the enemy’s defence and strike at close range with twin blades.', 'A panther emerging from violet mist']]
  };
  const places = {
    burg: [
      ['Die Zitadelle', 'In der innersten der drei Ringmauern hütet Eleni die Glut. Hier beginnt deine Reise. Wenn du die Viertel zurückeroberst, kehren die Bewohner auf ihre Plätze zurück.', 'Blick von einem Boot auf die Terrassen der weißen Hafenstadt'],
      ['The Citadel', 'Eleni tends the embers within the innermost of three walls. This is where your journey begins. As you reclaim each district, the people return to their homes.', 'A view from a boat towards the white terraces of the harbour city']],
    strand: [
      ['Der Weststrand', 'Die Schiffe liegen Kiel an Kiel am Strand. Zwischen den Schildreihen und dem Westtor bleibt die Straße leer. Worauf warten die Männer, die längst an Land sind?', 'Schiffe mit roten Segeln und Soldaten auf dem Sand'],
      ['The Western Shore', 'The ships lie keel to keel on the beach. The road from the ranks of shields to the western gate is empty. What are the men on the shore waiting for?', 'Red sails and soldiers lined up on the sand']],
    bruecke: [
      ['Die Ostbrücke', 'Die Brücke führt von der Burg ins Hinterland. Am anderen Ufer steht das zweite Heer. Wer den Draht im Schilf findet, kann dem Befehl bis zu seinem Ursprung folgen.', 'Eine Steinbrücke führt über den Fluss zum belagerten Tor'],
      ['The Eastern Bridge', 'The bridge leads from the citadel to the hinterland. A second army waits across the river. Find the wire in the reeds and trace the order back to its source.', 'A stone bridge spans the river at the gate']],
    kai: [
      ['Der stumme Kai', 'Auf Thaleias Schiff kennt jeder die beiden kurzen Lichtzeichen. In der Nacht der Belagerung erlischt das Feuer an der vertrauten Mole.', 'Ein erloschener Leuchtturm über dem Meer'],
      ['The Silent Quay', 'Everyone aboard Thaleia’s ship knows the two short flashes. On the night of the siege, the light on the familiar pier goes dark.', 'A dark lighthouse overlooking the sea']],
    tor: [
      ['Der Wachwechsel', 'Die Ablösung trägt die richtigen Schilde. Niemand fragt, warum noch Salzwasser von den Rändern tropft.', 'Wachmann mit einem versiegelten Befehl am Westtor'],
      ['The Changing of the Guard', 'The relief bears the right shields. No one asks why seawater is still dripping from their rims.', 'Guard at the western gate holding a sealed order']],
    heer: [
      ['Blick vom Wehrgang', 'Die Schildreihen am Fluss stehen still. Erst das Signal des Glockenmeisters soll sie in Bewegung setzen.', 'Die Legion am anderen Ufer der Ostbrücke'],
      ['From the Battlements', 'The shield wall by the river stands still. Only the bellmaster’s signal will set it in motion.', 'The legion across the river from the bridge']],
    athene: [
      ['Athene', 'Die Eule auf den blauen Bannern weist dir den Weg zum Turm. Unter ihm verläuft ein alter Wasserstollen.', 'Athene mit Eule und Speer vor dem Tempel'],
      ['Athena', 'The owl on the blue banners shows the way to the tower. An old water tunnel lies beneath it.', 'Athena holding a spear with her owl in flight']],
    zeus: [
      ['Zeus', 'Am Roten Abend wich das Meer vor der Küste zurück. Im Tempel von Zeus hält ein Register fest, wer damals heimgekehrt sein soll.', 'Zeus mit einem Blitz vor dem Tempel'],
      ['Zeus', 'On the Red Evening the sea receded. A register in the temple of Zeus records the names of those said to have returned.', 'Zeus with a lightning bolt before his temple']],
    poseidon: [
      ['Poseidon', 'Auf den Segeln im Hafen prangt der Dreizack. Für die Heimkehr bei Nacht vertrauen die Seeleute auf zwei kurze Lichtzeichen.', 'Poseidon vor Schiffen mit dem Dreizack auf den Segeln'],
      ['Poseidon', 'A trident marks the sails in the harbour. To find their way home at night, the sailors rely on two short flashes.', 'Poseidon in front of ships with the trident on their sails']],
    hades: [
      ['Hades', 'Im Tiefenarchiv der Unterwelt wartet ein Schreiber auf die Namen der Stadt. Eine Zeile für den Eid ist noch leer.', 'Hades mit Kerberos in einer unterirdischen Halle'],
      ['Hades', 'In the deep archive of the underworld a scribe waits for the names of the city. One line for an oath is still blank.', 'Hades and Cerberus in an underground hall']]
  };
  const paths = {
    hearth: ['Am Herd wird es warm. Eleni rückt den Jungen näher an die Glut. Im Zisternenhof musst du nun zuerst das obere Rad öffnen.', 'Warmth returns to the hearth. Eleni draws the boy closer to the embers. In the cistern court you must now open the upper wheel first.'],
    guard: ['Die Pumpen der Wachstoa laufen an. Zwischen den Scheiten fehlt die Marke des Glockenmeisters. Im Zisternenhof öffnest du das untere Rad zuerst.', 'The pumps at the guardhouse start up. The bellmaster’s token is missing from the stack of wood. In the cistern court you open the lower wheel first.']
  };
  const nav = $('#hauptmenu'), menu = $('.menubtn'), langBtn = $('#lang'), langPanel = $('#lang-options');
  const previews = $$('[data-view]'), gods = $$('[data-deity]'), classes = $$('[data-class]');
  const gallery = $('#viewer');
  let locale = 0, god = 'athene', spirit = 'knight', outcome = '', sequence = [], slide = 0;
  let previousPath;
  const original = new Map();
  function setText(el, prop, key, attr = false) {
    if (!original.has(el)) original.set(el, attr ? el.getAttribute(prop) : el[prop]);
    const val = locale ? (english[key] || places[key]?.[1]?.[0]) : original.get(el);
    if (attr) el.setAttribute(prop, val); else el[prop] = val;
  }
  function reveal(el) {
    if (!matchMedia('(prefers-reduced-motion: reduce)').matches)
      el.animate?.([{opacity: .45}, {opacity:1}], {duration:360, easing:'ease-out'});
  }
  function banner() {
    const p = people[god], art = $('#keyart');
    toggle(gods, gods.find(b => b.dataset.deity === god));
    gods.forEach(b => b.setAttribute('aria-label',people[b.dataset.deity].name[locale]));
    if ($('.hero').dataset.god !== god) {
      $('.hero').dataset.god = god;
      art.src = imageURL(god);
      reveal(art);
    }
    $('#god-name').textContent = p.name[locale];
    $('.hook').replaceChildren(p.line[locale][0],document.createElement('br'),p.line[locale][1]);
  }
  function showClass() {
    const [title, detail, name] = spirits[spirit][locale];
    toggle(classes,classes.find(b => b.dataset.class === spirit));
    $('#role-name').textContent=title;
    $('#role-detail').textContent=detail;
    const figure=$('#spirit'), zone=$('.role-art');
    figure.alt=name;
    if (zone.dataset.spirit !== spirit) {
      zone.dataset.spirit=spirit;
      figure.src=imageURL(spirit);
      reveal(figure);
    }
  }
  function decide() {
    $('.paths').hidden = !!outcome;
    const answer=$('.answer');
    answer.hidden = !outcome;
    $('#effect').textContent=outcome ? paths[outcome][locale] : '';
  }
  function changeLanguage(lang) {
    locale=Number(lang === 'en');
    root.lang = locale ? 'en' : 'de';
    $('#lang span').textContent=root.lang.toUpperCase();
    document.querySelector('meta[name="description"]').content=locale
       ? 'Heirs of the Red Light, Kal Legacy. Explore the Citadel of the Three Flames, choose your class and face your first decision in the siege.'
       : 'Heirs of the Red Light, Kal Legacy. Erkunde die Burg der Drei Feuer, wähle deine Klasse und erlebe die erste Entscheidung der Belagerung.';
    $$('[data-i]').forEach(x=>setText(x,'textContent',x.dataset.i));
    $$('[data-label]').forEach(x=>setText(x,'aria-label',x.dataset.label,true));
    $$('[data-alt]').forEach(x=>setText(x,'alt',x.dataset.alt,true));
    toggle($$('[data-language]'),$('[data-language="'+root.lang+'"]'));
    banner();showClass();decide();
    if (gallery.open) showSlide();
    document.dispatchEvent(new Event('heirs-language'));
  }

  function showSlide() {
    const key = sequence[slide].dataset.view, [cap, text, alt] = places[key][locale];
    $('#caption').textContent=cap;
    $('#image-description').textContent=text;
    const img=$('#large-image');
    img.src=imageURL(key); img.alt=alt;
    reveal(img);
  }
  function step(dir) {
    slide=(slide+dir+sequence.length)%sequence.length;
    showSlide();
    gallery.scrollTop=0;
  }
  function menus(which) {
    on(menu,which==='nav');
    nav.classList.toggle('open',which==='nav');
    on(langBtn,which==='lang');
    langPanel.hidden=which!=='lang';
  }
  function switchGod(button) { god=button.dataset.deity;banner(); }
  function switchRole(button) { spirit=button.dataset.class;showClass(); }
  function group(buttons, action) {
    buttons.forEach((b, i)=>{
      b.addEventListener('click',()=>action(b));
      b.addEventListener('keydown',e=>{
        if(e.key!=='ArrowLeft' && e.key!=='ArrowRight')return;
        e.preventDefault();
        const t=buttons[(i+(e.key==='ArrowLeft'?-1:1)+buttons.length)%buttons.length];
        t.focus({preventScroll:true});action(t);
      });
    });
  }
  group(gods,switchGod);
  group(classes,switchRole);
  $$('[data-branch]').forEach(b=>b.onclick=()=>{
    outcome = b.dataset.branch;
    previousPath = b;
    decide();
    $('.answer').focus({preventScroll:true});
  });
  $('#retry').onclick=()=>{
    outcome='';decide();previousPath.focus({preventScroll:true});
  };
  previews.forEach(b=>b.onclick=()=>{
    sequence=$$('[data-view]',b.parentElement);
    slide=sequence.indexOf(b);
    showSlide();
    gallery.showModal();
    gallery.scrollTop=0;
  });
  $('#previous').onclick=()=>step(-1);
  $('#next').onclick=()=>step(1);
  $('#viewer .close').onclick=()=>gallery.close();
  gallery.addEventListener('click',e=>{if(e.target===gallery) gallery.close()});
  gallery.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();
      step(e.key==='ArrowLeft'?-1:1);
    }
  });
  langBtn.onclick=()=>menus(isExpanded(langBtn)?null:'lang');
  menu.onclick=()=>{
    const opening = !isExpanded(menu);
    menus(opening?'nav':null);
    if(opening) (nav.querySelector('[aria-current]') || nav.querySelector('a')).focus({preventScroll:true});
  };
  $$('[data-language]').forEach(b=>b.onclick=()=>{
    changeLanguage(b.dataset.language);menus(null);
    langBtn.focus({preventScroll:true});
    try {localStorage.setItem('heirs.lang',root.lang)}catch{}
  });
  document.addEventListener('click',e=>{
    if(!e.target.closest('.lang-wrap, .menubtn'))menus(null);
  });
  document.addEventListener('focusin',e=>{
    if(!e.target.closest('.topbar') && (isExpanded(menu)||isExpanded(langBtn)))menus(null);
  });
  document.addEventListener('keydown',e=>{
    if (e.key!=='Escape' || gallery.open || $('#dev-lightbox').open)return;
    const selected=[langBtn,menu].find(isExpanded);
    if(selected){menus(null);selected.focus()}
  });
  const links=$$('a',nav);
  const sections=links.map(a=>$(a.hash));
  let queued=false;
  function refresh(){
    queued=false;
    const cut = Math.max(Math.min(innerHeight*.3,330),$('.topbar').offsetHeight+30);
    let at = 0;
    sections.forEach((section,k)=>{if(section.getBoundingClientRect().top<=cut) at=k});
    if (scrollY > 0 && scrollY + innerHeight >= root.scrollHeight - 3) at=links.length-1;
    links.forEach((a,i)=>{
      if(i===at){if(!a.hasAttribute('aria-current')) a.setAttribute('aria-current','location')}
      else a.removeAttribute('aria-current');
    });
  }
  function enqueue(){if(!queued){queued=true;requestAnimationFrame(refresh)}}
  addEventListener('scroll',enqueue,{passive:true});
  addEventListener('resize',()=>{menus(null);enqueue()});
  addEventListener('load',refresh);
  let pref='de';
  try {pref=localStorage.getItem('heirs.lang') || 'de'}catch{}
  const requested = new URLSearchParams(location.search).get('lang');
  if(requested==='de' || requested==='en') pref=requested;
  changeLanguage(pref);
  refresh();
})();
