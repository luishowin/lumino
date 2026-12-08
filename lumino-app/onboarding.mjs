export function mountOnboarding(host, preferences, { onTutor, onSubject, onLevel, onFinish }) {
  const controller = new AbortController();
  const { signal } = controller;
  const root = host.attachShadow({ mode: 'open' });
  root.innerHTML = `<link rel="stylesheet" href="./onboarding.css?v=86">
<div class="story" id="story" role="region" aria-label="Welcome to Lumino">
  <div class="park-backdrop" aria-hidden="true"></div>
  <div class="top"><div class="bars" id="bars" aria-hidden="true"></div></div>
  <div class="col" id="col">
    <div class="slide" id="slide"></div>
    <p class="hint" id="hint"></p>
  </div>
  <div class="ground" aria-hidden="true"></div>
</div>
<section class="flow" id="flow" hidden aria-label="Set up your learning">
  <div class="park-backdrop" aria-hidden="true"></div>
  <div class="fl-top"><button class="back" id="flback" type="button" aria-label="Back">←</button></div>
  <div class="fl-body" id="flbody"></div>
  <div class="fl-foot" id="flfoot"></div>
</section>
<div class="sr" id="live" aria-live="polite"></div>`;

  var ICONS={flame:"../assets/ui-icons/flame.webp",star:"../assets/ui-icons/star.webp",trophy:"../assets/ui-icons/trophy.webp"};
  var SUBJECTS=[
    {id:"math",name:"Mathematics",img:"../assets/ui-icons/math.webp"},{id:"physics",name:"Physics",img:"../assets/ui-icons/physics.webp"},
    {id:"chemistry",name:"Chemistry",img:"../assets/ui-icons/chemistry.webp"},{id:"biology",name:"Biology",img:"../assets/ui-icons/biology.webp"},{id:"english",name:"English",img:"../assets/ui-icons/english.webp"}];
  var EXPECT={
    math:["Numbers to 1000, adding, equal groups, halves and quarters.","Rounding, times tables, fractions of amounts, time and shapes.","Decimals, equivalent fractions, area, angles and charts.","Percentages, ratio, missing numbers, coordinates and chance."],
    physics:["Everyday forces, energy and simple measurement.","Speed, motion graphs, density and pressure.","Forces and motion, energy, waves and basic electricity.","Exam-style problems on mechanics, circuits and heat."],
    chemistry:["States of matter, mixtures and the particle model.","Atoms, elements, compounds and simple reactions.","Bonding, the periodic table, acids and bases.","Reaction rates, energy changes, organic chemistry and calculations."],
    biology:["Living things, cells and what plants and animals need.","Organs, nutrition and how ecosystems work.","Enzymes, transport, respiration and inheritance.","Exam-style problems on genetics, homeostasis and experiments."],
    english:["Reading short texts and writing clear sentences.","Paragraphs, spelling, punctuation and comprehension.","Summaries, descriptive and argument writing, language effects.","Exam-style reading and writing: analysis, evidence and persuasion."]
  };
  var TUTORS={
    charles:{name:'Charles',tag:'Relaxed and practical',stay:'I’m in. Bring me the move that surprised you and we’ll figure it out together.',end:'Pick a subject and find your first lesson on the map. If you start with maths, see how many different ways you can balance those pans.'},
    linda:{name:'Lizzie',tag:'Clear and structured',stay:'Hi, I’m Lizzie. Show me what you tried first. We can work through what happened from there.',end:'Choose a subject and we’ll open your map. In the maths playground, try changing just one pan first. I’m curious what you’ll notice.'}
  };
  function scene(file, description, height) {
    return '<img class="play-scene" src="../assets/onboarding/'+file+'.webp" width="480" height="'+height+'" alt="'+description+'">';
  }
  function img(n,w,h){return '<img src="'+ICONS[n]+'" alt="" width="'+w+'" height="'+h+'">'}

  // Start with familiar kinds of play, then take the same questions into Lumino.
  var slides=[
    {head:'Where will the water go?',pose:'greeting',dur:9500,
      visual:scene('sandpit','Two children dig a channel beside a sandcastle and pour water into it.',204),
      say:'I’m Charles. See that sandcastle? I’d dig a moat. Where would you dig the channel so the water reaches it?'},
    {head:'How wide can you build it?',pose:'thinking',dur:9000,
      visual:scene('wooden-bridge','Two children lay a wooden plank across block pillars to make a bridge.',176),
      say:'Slide the wooden pillars a little farther apart. The bridge holds. A little farther and… clatter. Where was the last spot that worked?'},
    {head:'One more brick?',pose:'encouraging',dur:9500,
      visual:scene('brick-arch','Two children snap small coloured bricks together over the opening of an arch.',182),
      say:'Suppose your toy car is too tall for that arch. Which bricks would you move so it can get through? You can take it apart as often as you like.'},
    {season:'summer',head:'Step into a digital playground',pose:'explaining',dur:9500,
      visual:scene('tip-the-pan','A girl places a cube on the lower pan of a tipping balance.',229)+'<div class="ex"><span>Balance Workshop</span></div>',
      say:'In Lumino’s maths playground, you get a balance and a pile of weights. Make one pan dip. Can you bring it level again without undoing your move?'},
    {season:'summer',head:'Can you keep it level?',pose:'thinking',dur:9000,
      visual:scene('lift-a-weight','A learner lifts a cube from the left pan and watches the beam tilt.',231)+'<div class="ex"><span>One weight off the left.</span><span>What about the right?</span></div>',
      say:'Pick your next move before you try it. If the beam tips the other way, you’ve found something worth another go.'},
    {season:'autumn',head:'There’s maths in that move',pose:'explaining',dur:9500,
      visual:scene('match-the-move','Two hands lift matching weights from opposite pans of a level balance.',223)+'<div class="ex"><span>x + 3 = 9</span><span>x + 2 = 8</span></div>',
      say:'Take one weight off each side and the beam stays level. After play, the study cards walk through a worked example. Those two equations tell the story of your move.'},
    {season:'winter',head:'Would it work with new numbers?',pose:'encouraging',dur:9500,
      visual:scene('mystery-weight','A learner studies a mystery box balanced against a stack of weights.',239)+'<div class="ex"><span>x + 4 = 11</span></div>',
      say:'Picture the two pans. What would you take off each one to find x? A short quiz gives you fresh problems to see what you can work out on your own.'},
    {gate:true,kind:'choose',head:'Pick your tutor',pose:'explaining'},
    {gate:true,kind:'final',head:'What will you try first?',pose:'encouraging',
      visual:'<div class="icons">'+img('flame',48,58)+img('trophy',60,52)+img('star',56,52)+'</div>'}
  ];

  var $=function(s){return root.querySelector(s)};
  var story=$('#story'),col=$('#col'),slideEl=$('#slide'),hintEl=$('#hint'),barsEl=$('#bars'),live=$('#live');
  var reduce=window.matchMedia('(prefers-reduced-motion: reduce)');
  var S={idx:0,elapsed:0,held:false,kpause:false,tutor:'charles',touched:false,flow:false,step:'subject',subject:null,level:null};
  var flow=$('#flow'),flBody=$('#flbody'),flFoot=$('#flfoot'),flBack=$('#flback'),timers=[];

  barsEl.innerHTML=slides.map(function(){return '<i><b></b></i>'}).join('');
  var fills=[].slice.call(barsEl.querySelectorAll('b'));

  function portrait(who,pose){return '<span class="portrait '+who+' pose-'+pose+'" aria-hidden="true"></span>'}
  function dialogue(who,pose,say,cta){
    return '<div class="dialogue">'+portrait(who,pose)+'<div class="panel"><span class="who">'+TUTORS[who].name+'</span><p>'+say+'</p></div></div>';
  }
  function chooseTop(){
    var rows=['charles','linda'].map(function(id){
      return '<button type="button" class="pick" data-tutor="'+id+'" aria-pressed="'+(S.tutor===id)+'"><span class="thumb '+id+'" aria-hidden="true"></span>'+
        '<span><b>'+TUTORS[id].name+'</b><small>'+TUTORS[id].tag+'</small></span></button>';
    }).join('');
    return '<div class="choices" role="group" aria-label="Tutor">'+rows+'</div>'+
      '<button type="button" class="cta" id="cta" data-act="continue">Continue with '+TUTORS[S.tutor].name+'</button>';
  }

  function render(){
    var s=slides[S.idx],who='charles',say,top='';
    story.dataset.season=s.season || 'spring';
    if(s.kind==='choose'){
      who=S.touched?S.tutor:'charles';
      say=S.touched?TUTORS[S.tutor].stay:'Want company while you experiment? Lizzie and I are both here. Choose who comes along. You can change tutors later in your profile.';
      top=chooseTop();
    }else if(s.kind==='final'){
      who=S.tutor;say=TUTORS[who].end;
      top=s.visual+'<button type="button" class="cta" id="cta" data-act="finish">Let’s go</button>';
    }else{say=s.say;top=s.visual||''}
    slideEl.className='slide'+(!s.visual&&!s.gate?' solo':'');
    slideEl.innerHTML='<div class="slide-top"><h1 class="hd">'+s.head+'</h1>'+top+'</div>'+dialogue(who,s.pose,say);
    live.textContent='Story '+(S.idx+1)+' of '+slides.length+': '+s.head+' '+say;
    paintHint();paint();
  }

  function hintText(){
    var s=slides[S.idx];
    if(S.held||S.kpause)return 'Paused';
    if(s.kind==='choose')return 'Pick a tutor to continue. Tap the left edge to go back.';
    if(s.kind==='final')return 'Tap the left edge to go back.';
    return 'Tap right for next, left for back. Hold to pause.';
  }
  function paintHint(){hintEl.textContent=hintText();story.classList.toggle('is-held',S.held||S.kpause)}

  function paint(){
    var s=slides[S.idx];
    fills.forEach(function(b,i){
      var v=i<S.idx?1:i>S.idx?0:(!s.dur||reduce.matches||preferences.reduceMotion)?1:S.elapsed/s.dur;
      b.style.transform='scaleX('+Math.min(1,v)+')';
    });
  }

  function go(i){
    if(i>=slides.length){startFlow();return}
    S.idx=Math.max(0,i);S.elapsed=0;render();
  }
  function nudge(){
    var c=$('#cta');if(!c)return;c.classList.remove('nudge');void c.offsetWidth;c.classList.add('nudge');
  }
  function next(){if(slides[S.idx].gate)nudge();else go(S.idx+1)}
  function prev(){go(S.idx-1)}
  function clearTimers(){timers.forEach(clearTimeout);timers=[]}
  function later(fn,ms){timers.push(setTimeout(fn,ms))}
  function startFlow(){S.flow=true;S.step='subject';story.hidden=true;flow.hidden=false;flowRender()}
  function backToStories(){clearTimers();S.flow=false;flow.hidden=true;story.hidden=false;S.idx=slides.length-1;S.elapsed=0;render()}
  function subj(){return SUBJECTS.filter(function(x){return x.id===S.subject})[0]}
  function levels(){return preferences.levels(S.subject)}
  function lvl(){return levels().filter(function(x){return x.id===S.level})[0]}
  var CHECK='<svg viewBox="0 0 7 6" shape-rendering="crispEdges" aria-hidden="true"><path fill="#06131A" d="M0 3h1v1h1v1h1V4h1V3h1V2h1V1h1v1H6v1H5v1H4v1H3v1H2V5H1V4H0z"/></svg>';

  function flowRender(){
    clearTimers();
    var t=TUTORS[S.tutor],body='',foot='',title='';
    flBack.hidden=!(S.step==='subject'||S.step==='level');
    if(S.step==='subject'){
      title='What would you like to learn first?';
      body='<h1 class="hd">'+title+'</h1><p class="fine">You can add the other subjects later.</p><div class="choices" role="group" aria-label="Subject">'+
        SUBJECTS.map(function(x,i){return '<button type="button" class="pick" style="--i:'+i+'" data-subject="'+x.id+'" aria-pressed="'+(S.subject===x.id)+'"><img class="sub-ic" src="'+x.img+'" alt=""><b>'+x.name+'</b></button>'}).join('')+'</div>';
    }else if(S.step==='level'){
      title='Which school year are you in?';
      body='<h1 class="hd">'+title+'</h1><p class="fine">We’ll start '+subj().name+' at the right place for you.</p>'+
        levels().map(function(x,i){
          var head=i===0||levels()[i-1].band!==x.band?(i?'</div>':'')+'<h2 class="band">'+x.band+'</h2><div class="choices" role="group" aria-label="'+x.band+'">':'';
          return head+'<button type="button" class="pick level'+(x.available?'':' soon')+'" style="--i:'+i+'" data-level="'+x.id+'" aria-pressed="'+(S.level===x.id)+'"'+
            (x.available?'':' aria-describedby="soon-'+x.id+'"')+'><span><b>'+x.name+'</b><small class="muted">Ages '+x.ages+' · '+EXPECT[S.subject][i]+'</small></span>'+
            (x.available?'':'<em class="soon-tag" id="soon-'+x.id+'">Available soon</em>')+'</button>';
        }).join('')+'</div>';
      foot='<p class="fine">Not sure? Pick the closest one. You can change it any time.</p>';
    }else if(S.step==='prep'){
      title='Preparing your lessons';
      var items=['Mapping '+subj().name+' topics','Matching them to your level','Lining up your first lesson'];
      body='<h1 class="hd">'+title+'</h1><ul class="checks" id="checks">'+items.map(function(x){return '<li><span class="tick">'+CHECK+'</span>'+x+'</li>'}).join('')+'</ul>'+
        '<div class="seg" id="seg" aria-hidden="true">'+new Array(11).join('<i></i>')+'</div>'+
        dialogue(S.tutor,'thinking','Give me a moment. I’m putting your first lessons together.');
    }else{
      title='Plan is set';
      body='<h1 class="hd">'+title+'</h1><div class="plan"><div class="plan-head"><img class="sub-ic" src="'+subj().img+'" alt=""><div><b>'+subj().name+'</b><small>'+lvl().name+'</small></div></div>'+
        '<ul><li>Your first lesson is ready.</li><li>Follow your roadmap and try the first lesson.</li><li>Finish a lesson to start your streak.</li></ul>'+
        '<div class="plan-tutor"><span class="thumb '+S.tutor+'" aria-hidden="true"></span>With '+t.name+'</div></div>';
      foot='<button type="button" class="cta purple" data-act="start">Start now and get a free streak recharge</button><button type="button" class="textbtn" data-act="skip">Skip to home screen</button>';
    }
    flBody.innerHTML=body;flFoot.innerHTML=foot;flBody.scrollTop=0;
    live.textContent=title;
    if(S.step==='prep')runPrep();
  }

  function runPrep(){
    var lis=[].slice.call(flBody.querySelectorAll('#checks li')),segs=[].slice.call(flBody.querySelectorAll('#seg i'));
    segs.forEach(function(el,i){later(function(){el.classList.add('on')},350+i*400)});
    lis.forEach(function(el,i){later(function(){el.classList.add('on')},1300+i*1400)});
    later(function(){S.step='plan';flowRender()},350+segs.length*400+700);
  }

  function mark(sel,on){[].forEach.call(flBody.querySelectorAll(sel),function(n){n.setAttribute('aria-pressed',String(n===on))})}
  flBack.addEventListener('click',function(){
    if(S.step==='level'){S.step='subject';flowRender()}else if(S.step==='subject')backToStories();
  });
  flBody.addEventListener('click',function(e){
    var a=e.target.closest('[data-subject]'),b=e.target.closest('[data-level]');
    if(a){S.subject=a.dataset.subject;onSubject(S.subject);S.level=null;mark('[data-subject]',a);later(function(){S.step='level';flowRender()},260)}
    else if(b){S.level=b.dataset.level;onLevel(S.level);mark('[data-level]',b);later(function(){S.step='prep';flowRender()},260)}
  });
  flFoot.addEventListener('click',function(e){const button=e.target.closest('[data-act]');
    if(button)onFinish(button.dataset.act)});

  /* In-slide buttons */
  slideEl.addEventListener('click',function(e){
    var t=e.target.closest('[data-tutor]');
    if(t){S.tutor=t.dataset.tutor;S.touched=true;render();return}
    var a=e.target.closest('[data-act]');
    if(!a)return;
    if(a.dataset.act==='continue'){onTutor(S.tutor);go(S.idx+1)}
    if(a.dataset.act==='finish')startFlow();
  });

  /* Gestures: tap left third = back, tap the rest = next, press and hold = pause. */
  var g=null,lastNav=0;
  /* The click that trails a navigation tap would land on whatever new button is under the finger. Swallow it. */
  story.addEventListener('click',function(e){if(performance.now()-lastNav<350){e.stopPropagation();e.preventDefault()}},true);
  story.addEventListener('contextmenu',function(e){e.preventDefault()});
  story.addEventListener('pointerdown',function(e){
    if(e.pointerType==='mouse'&&e.button!==0)return;
    if(e.target.closest('button,a'))return;
    g={id:e.pointerId,x:e.clientX,y:e.clientY,held:false,moved:false};
    g.timer=setTimeout(function(){if(g&&!g.moved){g.held=true;S.held=true;paintHint()}},220);
  });
  window.addEventListener('pointermove',function(e){
    if(!g||e.pointerId!==g.id)return;
    if(Math.hypot(e.clientX-g.x,e.clientY-g.y)>10){g.moved=true;clearTimeout(g.timer)}
  },{signal});
  function release(e){
    if(!g||e.pointerId!==g.id)return;
    var gg=g;g=null;clearTimeout(gg.timer);
    if(gg.held){S.held=false;lastNav=performance.now();paintHint();return}
    if(e.type!=='pointerup'||gg.moved)return;
    var r=col.getBoundingClientRect();
    lastNav=performance.now();
    if((e.clientX-r.left)/r.width<0.33)prev();else next();
  }
  window.addEventListener('pointerup',release,{signal});
  window.addEventListener('pointercancel',release,{signal});

  document.addEventListener('keydown',function(e){
    if(S.flow||e.repeat||e.altKey||e.ctrlKey||e.metaKey)return;
    if(e.key==='ArrowRight'){e.preventDefault();next()}
    else if(e.key==='ArrowLeft'){e.preventDefault();prev()}
    else if(e.key===' '&&!root.activeElement?.closest('button')){e.preventDefault();S.kpause=!S.kpause;paintHint()}
  },{signal});

  let animation;
  var last;
  function tick(t){
    var dt=last==null?0:Math.min(100,t-last);last=t;
    var s=slides[S.idx];
    if(!S.flow&&s.dur&&!S.held&&!S.kpause&&!document.hidden&&!reduce.matches&&!preferences.reduceMotion){
      S.elapsed+=dt;
      if(S.elapsed>=s.dur)go(S.idx+1);else paint();
    }
    animation=requestAnimationFrame(tick);
  }
  S.tutor = preferences.tutor || 'charles';
  S.subject = preferences.subject;
  S.level = preferences.level;
  if (S.subject || preferences.tutor) {
    S.flow = true;
    S.step = S.level ? 'plan' : S.subject ? 'level' : 'subject';
    story.hidden = true;
    flow.hidden = false;
    flowRender();
  } else {
    render();
  }
  animation=requestAnimationFrame(tick);
  return () => {
    controller.abort();
    clearTimeout(g?.timer);
    clearTimers();
    cancelAnimationFrame(animation);
  };

}
