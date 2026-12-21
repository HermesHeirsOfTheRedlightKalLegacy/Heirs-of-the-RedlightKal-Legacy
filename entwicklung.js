'use strict';
(() => {
  const $ = sel => document.querySelector(sel);
  const all = sel => [...document.querySelectorAll(sel)];
  const media = filename => 'assets/' + filename;
  let lang = 0, topic = 'weather', state = 'built', option = -1, lightIndex = 0;
  const t = pair => typeof pair === 'string' ? pair : pair[lang];
  const base = 'https://discord.com/channels/1570509189246222477/';
  const roadLinks = ['1570569745973907618','1570570939949654094'];
  const hud = ['Classic','Olympian Marble','Grove of Athena',"Poseidon’s Harbor",'Crown of the Underworld'];
  const show = {
    weather: {
      date:'2026-12-19', post:'1583897712967942234',
      title:['Winter am Wachhoftor','Winter at the guard gate'],
      text:['Zieh den goldenen Griff über das Tor. Die Ziegel verschwinden unter dem Schnee, doch der Durchgang bleibt frei.',
            'Drag the golden handle across the gate. The roof tiles disappear beneath the snow while the passage stays clear.'],
      images:[
        ['gate-0.jpg',['Sonne','Sun'],['Rote Ziegeldächer im Licht vor dem ersten Schauer.','Terracotta roof tiles in the sunshine before the first shower.']],
        ['gate-22.jpg',['Flocken','First snow'],['Schnee sammelt sich in den Fugen. Auf dem Platz schimmert noch das nasse Pflaster.','Snow settles in the joints. Wet cobbles still glisten in the square.']],
        ['gate-54.jpg',['Schneedecke','Snow cover'],['Die Flocken haben aufgehört. Auf Mauerkronen und Dächern bleibt der Schnee liegen.','The snowfall has stopped. Snow still covers the roofs and battlements.']],
        ['gate-128.jpg',['Tauwetter','Thaw'],['Auf der Sonnenseite kommen die roten Ziegel zuerst zum Vorschein. Im Schatten hält sich der Schnee.','Sunlit tiles are the first to turn red again. Snow lingers in the shade.']]
      ]
    },
    sets: {
      date:'2026-12-12', post:'1581419632290439198',
      title:['Ausrüstung im Vergleich','Gear in detail'],
      images:[
        ['g60.png','G60',['Goldsäume setzen sich vom dunklen Stoff ab. Die Vorderansicht zeigt die vier Klassen nebeneinander.','Gold trim stands out against dark cloth. This front view lines up all four classes.']],
        ['g62.png','G62',['Darkness greift die Farben von G60 auf. Oben siehst du die ursprünglichen Waffen, darunter die neuen Klingen, Bögen und Stäbe.','Darkness picks up the G60 palette. Compare the original weapons above with the new blades, bow and staff below.']],
        ['g80.png','G80',['Die Hades-Reihe verbindet dunkle Platten mit glutroten Kanten. Vergleiche die Details von Rüstung und Waffen in beiden Varianten.','The Hades set pairs dark plates with ember-red edges. Compare armour and weapons across both versions.']],
        ['g90.png','G90',['Amphitrite trägt die Farben des Meeres. Bei der veredelten Variante zeichnen helle Türkislinien die Konturen der Rüstung nach.','Amphitrite wears the colours of the sea. Bright turquoise lines follow the outlines of the enhanced armour.'],'1581419947928854709']
      ]
    },
    weapons: {
      date:'2026-12-06', post:'1578937424745205760',
      title:['Aus der Waffenschmiede','From the forge'],
      images:[
        ['idaean.png','G165',['Idaean. Goldene Blätter winden sich um den Bogen und wachsen am Stab zu einem Zweig. Ein früher Entwurf aus dem Showroom.','Idaean. Gold leaves curl around the bow and grow into a branch on the staff in this early concept.']],
        ['tartarean.png','G180',['Tartarean. Spitze Flügel und dunkles Metall geben den Waffen ihre kantige Silhouette. Gezeigt ist die Konzeptfassung.','Tartarean. Sharp wings and dark metal give these weapon concepts their angular silhouette.']],
        ['sealkeeper.png','G200',['Sealkeeper. Die breite Mondsichel des Bogens und der violette Kristall am Stab kennzeichnen diesen Entwurf.','Sealkeeper. A broad crescent bow and a violet stone on the staff distinguish this design.']]
      ]
    },
    ui: {
      date:'2026-11-17', post:'1572228756938956810',
      title:['Fünf Gesichter der Burg','Five faces of the citadel'],
      images:hud.map((title,n)=>['ui-'+n+'.png',title,[
        'Wechsle den Rahmen von Elenis Gespräch am Herdfeuer. Aus der HUD-Idee im Showroom sind fünf wählbare Stile im Spiel geworden.',
        'Switch the frame around Eleni’s conversation at the hearth. The original HUD preview led to five styles available in the game.']])
    }
  };
  const phases = [
    [['Rekonstruktion','Reconstruction'],['Die Spielinhalte von Redlight und Hades bilden die gemeinsame Grundlage.','Redlight and Hades come together as the foundation of Kal Legacy.']],
    [['Lore, Systeme & Engine','Lore, systems & engine'],['Eine eigene griechische Geschichte, neue Spielregeln und Anpassungen an der Engine.','An original Greek storyline, new game mechanics and changes to the engine.']],
    [['Neue Spielinhalte','New game content'],['Neue Gegner und Gebiete erhalten passende Bauwerke, Effekte und Begleiter.','New regions and foes are joined by buildings, effects and companions.']],
    [['Community & Closed Beta','Community & closed beta'],['Discord für die Community öffnen und die ersten geschlossenen Spielrunden auswerten.','Open Discord to the community and review feedback from closed playtests.']],
    [['Optimierung & Web','Optimisation & web'],['Leistung und Spielbalance prüfen, die Website ausbauen und Abstimmungen vorbereiten.','Test performance and balance, expand the website and prepare voting.']],
    [['Systemausbau','System expansion'],['Nach den ersten Tests bestehende Systeme verfeinern und weitere Spielmechaniken ergänzen.','Refine systems after the first tests and add further game mechanics.']],
    [['Open Beta & Feedback','Open beta & feedback'],['Die Community spielt öffentlich, meldet Fehler und entscheidet mit, was vor dem Start noch fehlt.','Open playtests let the community report issues and help shape the final changes.']],
    [['Offizieller Release','Official release'],['Ziel ist eine stabile Spielwelt mit abgestimmten Klassen, Gegnern und Belohnungen.','The goal is a stable world with well-balanced classes, encounters and rewards.']]
  ];
  // Snapshot of the local PC build and the published roadmap. No Discord client credentials.
  const features = {
    built:[
      ['book',['Starterkampagne bis Stufe 30','Starter campaign to level 30'],['Damas’ Bruch mit den Göttern führt dich durch zehn Hauptaufträge und sieben Nebenaufträge vom Herdhof bis zum Glockenwagen.','Follow Damas’s break with the gods from the hearth to the bell wagon in ten main quests and seven side quests.']],
      ['compass',['Acht Entscheidungen, drei Ausgänge','Eight choices, three endings'],['Wer bekommt das Brennholz? Wer darf die Namen der Stadt bewahren? Die Chronik merkt sich deinen Weg. Die spätere Fraktionswahl bleibt offen.','Who gets the firewood? Who keeps the names of the city? Your chronicle records your path without locking you into a faction.']],
      ['temple',['Fünf Zustände der Belagerung','Five stages of the siege'],['Mit jeder Befreiung verändert sich die Stadt. Wachen beziehen Posten, Werkbänke kehren zurück und neue Wege öffnen sich.','As the city is reclaimed, guards take up posts, workshops reopen and routes change.']],
      ['screen',['Questbuch und Wegweiser','Quest book and guidance'],['Q öffnet deine Aufträge. Wähle einen Namen für die Details. Gegnerporträts, eine goldene Wegspur und Autolaufen helfen dir beim nächsten Schritt.','Press Q to see quests. Select a name for details. Enemy portraits, a golden trail and auto-run help you find the next objective.']],
      ['compass',['Minimap mit Questziel','Quest markers on the minimap'],['Mit M öffnest du die Karte der Zitadelle. Sie markiert das gewählte Ziel. Ziehe das Fenster größer oder nutze eine der drei Zoomstufen.','Press M to open the citadel map. It marks your selected objective. Resize the window or choose one of three zoom levels.']],
      ['screen',['Fünf HUD-Stile','Five HUD styles'],['Vom klassischen Rahmen bis zu Grove of Athena. Inventar, Fertigkeiten, Charakter und Auftragsfenster übernehmen deinen Stil. 16 Panoramen zeigen die Orte der Questgeschichte.','From Classic to Grove of Athena, your choice carries over to inventory, skills, character and quest windows. Sixteen panoramas illustrate the story.']],
      ['ship',['Vorspiel und Hafenfeuer','Prologue and harbour lights'],['The Tenth Stroke zeigt den Beginn der Belagerung. Mit Escape überspringst du den Film, mit U schaltest du die Untertitel um.','The Tenth Stroke shows the start of the siege. Press Escape to skip the film or U to toggle subtitles.']],
      ['temple',['Burgwetter und Stadtleben','Citadel weather and city life'],['Wachpatrouillen und Boten bewegen sich durch die Stadt. Im Winter bedeckt Schnee Dächer und Stege, während die Feuerstellen frei bleiben. Das Wetter ändert keine Kampfwerte.','Guards patrol and messengers cross the city. In winter, snow covers roofs and piers but melts around the fires. Weather leaves combat stats unchanged.']],
      ['armor',['Ausrüstung aufwerten','Equipment upgrades'],['F4 zeigt dir geeignete Waffen, Rüstungen, Schmuck und vorhandenes Material für die nächste Aufwertung.','Press F4 to see eligible weapons, armour, jewellery and available upgrade materials.']],
      ['player',['Vier Klassen und Jobwechsel','Four classes and job changes'],['Knight, Archer, Mage und Thief starten mit eigenen Fähigkeiten. Am Ende des Burgauftrags wartet der erste Berufswechsel.','Knight, Archer, Mage and Thief begin with distinct skills. The citadel campaign leads to your first job change.']],
      ['weapon',['Mystery und Awaken','Mystery and Awaken'],['Der Mystery Master erweitert deine Fertigkeiten. Nach dem dritten Berufswechsel eröffnet Awaken weitere Fähigkeiten für deinen gewählten Weg.','The Mystery Master expands your skills. After the third job change, Awaken adds abilities for your chosen path.']],
      ['armor',['Begleiter und Flügel','Pets and wings'],['Beim Pet & Wing Master findest du Begleiter und Flügel. Begleiter folgen deiner Figur. Federn dienen der Aufwertung.','Visit the Pet & Wing Master for pets and wings. Companions follow your character and feathers are used for upgrades.']]
    ],
    planned:[
      ['weapon',['Klassenbalance im Spieltest','Class balance playtest'],['Im offenen Alphatest sollen alle vier Klassen die Starterkampagne ohne Testhilfen spielen. Schaden, Heilung und Schwierigkeit werden danach abgestimmt.','In open alpha, all four classes will play the starter campaign without shortcuts. Damage, healing and difficulty will be tuned using the results.']],
      ['book',['Englische Spieltexte','English localisation'],['Wenn die deutsche Fassung feststeht, folgen die englischen Dialoge, Questtexte und die Chronik. Das englische Vorspiel gibt es bereits.','Once the German script is final, dialogue, quest text and the chronicle will follow in English. The English prologue is already available.']],
      ['armor',['Weitere Ausrüstung','More equipment'],['Für höhere Grade gibt es bereits Entwürfe. Als Nächstes müssen die Modelle an den Klassen und in Bewegung geprüft werden. Die Vorschau im Showroom zeigt den Entwurfsstand.','Higher grades already have concept sheets. Their models still need to be tested on each class and in motion. See the designs in the showroom.']],
      ['screen',['Voting auf der Website','Website voting'],['Die Roadmap sieht Abstimmungen auf der Website vor. Welche Themen zur Wahl stehen, ist noch offen.','The roadmap calls for website voting. Topics are still to be decided.']],
      ['compass',['Leistung und öffentliche Tests','Performance and public testing'],['Vor dem Release stehen Lasttests, Rückmeldungen aus der Community und weitere Fehlerkorrekturen an. Termine folgen im Discord.','Load tests, community feedback and fixes are planned before release. Watch Discord for dates.']]
    ]
  };

  function element(tag,text,cls) {
    const node=document.createElement(tag);
    if(text) node.textContent=text;
    if(cls) node.className=cls;
    return node;
  }
  function icon(symbol) {
    const svg=document.createElementNS('http://www.w3.org/2000/svg','svg');
    const use=document.createElementNS(svg.namespaceURI,'use');
    svg.setAttribute('class','icon');
    svg.setAttribute('aria-hidden','true');
    use.setAttribute('href','#'+symbol);
    svg.append(use);
    return svg;
  }
  function pressed(buttons,key,active) {
    buttons.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset[key]===active)));
  }
  function group(buttons,callback) {
    buttons.forEach((b,index)=>{
      b.addEventListener('click',()=>callback(b));
      b.addEventListener('keydown',e=>{
        if(e.key!=='ArrowLeft'&&e.key!=='ArrowRight')return;
        e.preventDefault();
        const i=(index+(e.key==='ArrowRight'?1:-1)+buttons.length)%buttons.length;
        buttons[i].focus({preventScroll:true});
        callback(buttons[i]);
      });
    });
  }
  const split=$('#split'), range=$('#compare'), frame=$('.dev-visual'), box=$('#dev-lightbox');
  function compare() {
    frame.style.setProperty('--divide',range.value+'%');
    const sunlight=Number(range.value);
    range.setAttribute('aria-valuetext',sunlight+t([' % Sonne, ','% sun, '])+(100-sunlight)+t([' % Schnee','% snow']));
  }
  function titleFor(row) {
    return topic==='ui'? t(['HUD · ','HUD · '])+t(row[1]):t(show[topic].title)+' · '+t(row[1]);
  }
  function displayImage() {
    const d=show[topic], isSplit=topic==='weather'&&option===-1;
    const img=d.images[isSplit?2:option];
    frame.dataset.kind=topic;
    split.hidden=$('#dev-before').hidden=!isSplit;
    compare();
    $('#dev-picture').src=media(img[0]);
    $('#dev-picture').alt=isSplit?t(['Dieselbe Toranlage bei Sonne und Schnee','The same gate in sunshine and snow']):titleFor(img);
    $('#dev-date').textContent=new Intl.DateTimeFormat(lang?'en-GB':'de-DE',{dateStyle:'long',timeZone:'UTC'}).format(new Date(d.date+'T12:00:00Z'));
    $('#dev-title').textContent=topic==='ui'?t(img[1]):t(d.title);
    $('#dev-desc').textContent=t(isSplit?d.text:img[2]);
    $('#post').href=base+'1570511100745748501/'+(img[3]||d.post);
    pressed(all('[data-variant]'),'variant',String(option));
    pressed(all('[data-topic]'),'topic',topic);
  }
  function drawTopics() {
    const labels=show[topic].images.map((row,i)=>[i,t(row[1])]);
    if(topic==='weather') labels.unshift([-1,t(['Vergleich','Compare'])]);
    const choices=labels.map(([i,label])=>{
      const b=element('button',label);
      b.dataset.variant=String(i);
      return b;
    });
    $('#variants').replaceChildren(...choices);
    group(choices,b=>{option=Number(b.dataset.variant); displayImage();});
    displayImage();
  }
  group(all('[data-topic]'),b=>{
    if(topic===b.dataset.topic)return;
    topic=b.dataset.topic;
    option={weather:-1,sets:3,weapons:0,ui:2}[topic];
    drawTopics();
  });
  range.addEventListener('input',compare);
  function large(delta) {
    const images=show[topic].images;
    lightIndex=(lightIndex+delta+images.length)%images.length;
    const item=images[lightIndex],img=$('#dev-large');
    img.src=media(item[0]);
    img.alt=t(item[2]);
    $('#dev-caption').textContent=titleFor(item);
  }
  $('#enlarge').onclick=()=>{
    lightIndex=option===-1?(Number(range.value)>50?0:2):option;
    large(0);box.showModal();
  };
  $('#dev-prev').onclick=()=>large(-1);
  $('#dev-next').onclick=()=>large(1);
  $('#dev-lightbox .close').onclick=()=>box.close();
  box.addEventListener('click',e=>{if(e.target===box)box.close();});
  box.addEventListener('keydown',e=>{
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();large(e.key==='ArrowLeft'?-1:1);
    }
  });

  function drawRoad() {
    $('#road-source').href=base+'1570510924157292604/'+roadLinks[lang];
    $('#road-steps').replaceChildren(...phases.map(([title,copy],i)=>{
      const row=element('div',null,'phase');
      row.append(element('b',String(i+1).padStart(2,'0')));
      const body=element('div');
      body.append(element('h3',t(title)),element('p',t(copy)));
      row.append(body);
      return row;
    }));
  }
  const find=$('#search'),list=$('#feature-list');
  const norm=s=>s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
  function filter() {
    const term=norm(find.value);
    const matches=row=>norm(row.slice(1).map(t).join(' ')).includes(term);
    const counts={};
    for (const [k,v] of Object.entries(features)) {
      counts[k]=v.filter(matches).length;
      $('[data-state="'+k+'"] b').textContent=counts[k];
    }
    [...list.children].forEach((el,i)=>el.hidden=!matches(features[state][i]));
    const other=state==='built'?'planned':'built';
    $('#found').className=counts[state]?'sr':'no-results';
    $('#found').textContent=counts[state]?counts[state]+t([' Treffer',' results']):t(['Keine passenden Einträge.','No matches.'])+
      (counts[other]?t([' Treffer unter „',' Matches under “'])+$('[data-state="'+other+'"] span').textContent+t(['“.','”.']):'');
    $('#clear').hidden=!term;
  }
  function drawList() {
    pressed(all('[data-state]'),'state',state);
    $('#feature-intro').textContent=state==='built'?
      t(['Im lokalen Spielstand · 20. Dezember 2026','In the local build · 20 December 2026']):
      t(['Nächste Schritte und Vorhaben ohne festen Termin','Next steps and plans without a fixed date']);
    find.placeholder=find.getAttribute('aria-label');
    const opened=new Set(all('#feature-list details[open]').map(d=>d.id));
    list.replaceChildren(...features[state].map(([symbol,title,copy],i)=>{
      const row=element('details');
      row.id='feature-'+state+'-'+i;
      row.open=opened.has(row.id);
      const summary=element('summary');
      summary.append(icon(symbol),element('span',t(title)));
      row.append(summary,element('p',t(copy)));
      return row;
    }));
    filter();
  }
  group(all('[data-state]'),b=>{
    state=b.dataset.state;
    drawList();
  });
  find.addEventListener('input',filter);
  $('#clear').onclick=()=>{find.value='';filter();find.focus({preventScroll:true});};
  function render() {
    lang=Number(document.documentElement.lang==='en');
    drawTopics();drawRoad();drawList();
    if(box.open)large(0);
  }
  function openDeepLink() {
    const hash=location.hash;
    if(hash==='#geplant'||hash==='#eingebaut'){
      state=hash==='#geplant'?'planned':'built';
      drawList();
      $('#systeme').scrollIntoView({behavior:'instant'});
    }
  }
  document.addEventListener('heirs-language',render);
  window.addEventListener('hashchange',openDeepLink);
  render(); openDeepLink();
})();
