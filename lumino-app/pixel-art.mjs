var P={'.':null,h:'#1B1311',s:'#8A5230',b:'#2A1C16',g:'#D8E8E4',o:'#E8782F',d:'#FFD25E',p:'#2B3F52',k:'#0C1217',e:'#1B1311',t:'#2FB88A',m:'#6AF4BF',y:'#FFE135',r:'#FF7A5C',w:'#EAF4EE'};
var IC={'.':null,m:'#6AF4BF',w:'#EAF4EE',g:'#6AF4BF',y:'#FFE135',r:'#FF7A5C',k:'#0C1217',Y:'#C9AC00'};
var SP={
 charles:{pal:P,rows:['...hhhhhh...','..hhhhhhhh..','..hssssssh..','..sggssggs..','..ssssssss..','..sbbbbbbs..','...bbbbbb...','....bbbb....','..oooooooo..','.soodooodos.','.soooooooos.','.soodooodos.','..oooooooo..','..pppppppp..','..ppp..ppp..','..kkk..kkk..']},
 linda:{pal:P,rows:['...hhhhhh...','..hhhhhhhh..','.hhsssssshh.','.hhsessesshh','.hhssssssshh','.hhsssrrsshh','.hhh.ss.hhh.','..tttttttt..','.stttddtttts.','.stttttttts.','.stttttttts.','..tttttttt..','..pppppppp..','..ppp..ppp..','..ppp..ppp..','..kkk..kkk..']},
 hero:{pal:P,tones:{banana:{m:'#FFE135',y:'#C9AC00'},coral:{m:'#FF7A5C',y:'#C94A30'},sky:{m:'#8BD3FF',y:'#4A9ED4'}},rows:['..hhhhhh..','.hhhhhhhh.','.hssssssh.','.hsessesh.','.hssssssh.','..mmmmmm..','.smmmmmms.','.smyyyyms.','.smmmmmms.','..pppppp..','..pp..pp..','..kk..kk..']},
 shield:{pal:IC,rows:['mmmmmmmm','mmmmmmmm','mmmwwmmm','mmmwwmmm','mmwwwwmm','.mmwwmm.','..mmmm..','...mm...']},
 lantern:{pal:IC,rows:['..kk..','.kkkk.','kyyyyk','kyYYyk','kyyyyk','kyYYyk','kyyyyk','.kkkk.','..kk..']},
 flame:{artSize:8},
 bolt:{artSize:8},
 star:{artSize:8},
 trophy:{artSize:10},
 'ic-math':{pal:IC,rows:['...mm...','...mm...','...mm...','mmmmmmmm','mmmmmmmm','...mm...','...mm...','...mm...']},
 'ic-chem':{pal:IC,rows:['..wwww..','...ww...','...ww...','..gggg..','.gggggg.','gggggggg','gggggggg','.wwwwww.']},
 'ic-bio':{pal:IC,rows:['......gg','....gggg','..gggggg','.ggggggg','.gggggg.','gggggg..','gg.gg...','g.......']},
 'ic-eng':{pal:IC,rows:['......yy','.....yyy','....yyy.','...yyy..','..yyy...','.ryy....','rrw.....','rr......']}
};
function drawSprite(rows,pal,scale){
  var h=rows.length,w=Math.max.apply(null,rows.map(function(r){return r.length}));
  var c=document.createElement('canvas');c.width=w;c.height=h;c.className='px';
  c.style.width=w*scale+'px';c.style.height=h*scale+'px';
  var x=c.getContext('2d');
  rows.forEach(function(r,y){for(var i=0;i<r.length;i++){var col=pal[r[i]];if(col){x.fillStyle=col;x.fillRect(i,y,1,1)}}});
  return c;
}

function iconURL(name) {
  return new URL(`../assets/ui-icons/${name}.webp`, import.meta.url);
}

function artSprite(name, size) {
  const image = document.createElement('img');
  image.className = 'sprite-art';
  image.width = size;
  image.height = size;
  image.alt = '';
  image.src = iconURL(name);
  return image;
}

export function hydrate(root){
  root.querySelectorAll('[data-sprite]:not([data-done])').forEach(function(n){
    var name=n.dataset.sprite,sc=+n.dataset.scale||4,tone=n.dataset.tone,sp=SP[name];
    if(!sp)return;
    if(name==='linda'||name==='charles'){
      n.classList.add('tutor-sprite', 'tutor-sprite--'+name);
      n.style.setProperty('--tutor-size', sc*sp.rows.length+'px');
      n.setAttribute('aria-hidden','true');
      n.dataset.done='1';
      return;
    }
    var pal=tone&&sp.tones&&sp.tones[tone]?Object.assign({},sp.pal,sp.tones[tone]):sp.pal;
    var node=sp.artSize ? artSprite(name, sp.artSize * sc) : drawSprite(sp.rows,pal,sc);
    n.replaceChildren(node);n.dataset.done='1';n.setAttribute('aria-hidden','true');
  });
}
export function spr(name,scale,tone,cls){return '<span class="sprite '+(cls||'')+'" data-sprite="'+name+'" data-scale="'+scale+'"'+(tone?' data-tone="'+tone+'"':'')+'></span>'}

export function uiIcon(id) {
  return `<img class="ui-icon" src="${iconURL(id)}" alt="">`;
}
