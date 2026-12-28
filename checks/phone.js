// The diagram is followed by a scrollable record on small screens.
await settle();
const p=document.getElementById('inspPanel'),pr=p.getBoundingClientRect();
ok(A.phone() && pr.top>=document.querySelector('canvas').getBoundingClientRect().bottom-1 && pr.top<innerHeight,'phone record follows the diagram');
ok(A.iso.part==='core','a link opens straight into inspect');
const r=A.screenRectOf('core');
ok(inside(r,freeRect())&&!covers(r).length,'phone inspector frames the iron cores '+fmt(r));
const title=document.querySelector('#record h2');
ok(title && title.getBoundingClientRect().top<innerHeight,'the record title is visible below the diagram');
const before=JSON.stringify(A.goal);
p.scrollIntoView();await settle();
ok(scrollY>0 && title.getBoundingClientRect().top<innerHeight/2,'the full record is reachable by scrolling');
document.getElementById('toDiagram').click();await settle();
ok(scrollY===0 && JSON.stringify(A.goal)===before,'Diagram returns to the same camera');
// The axis marker sits in a corner of the picture. The part is framed clear of it, taken apart or not, with a sheet or without.
const underMarker=()=>{
  const m=document.getElementById('triad').getBoundingClientRect();if(!m.width||getComputedStyle(document.getElementById('triad')).visibility==='hidden')return 0;
  let n=0;for(let x=m.left+2;x<m.right;x+=3)for(let y=m.top+2;y<m.bottom;y+=3)if(Math.hypot(x-(m.left+m.right)/2,y-(m.top+m.bottom)/2)<m.width/2&&A.pickAt(x,y)?.part===A.iso.part)n++;
  return n;
};
A.endInspect();A.inspect('torus');A.setApart(true);await settle();
const bare=underMarker(),zoomBare=A.goal.zoom;A.keep('Tube wall');await settle();const kept=underMarker();
ok(!bare&&!kept,`the axis marker covers no flange of the section taken apart (${bare} and ${kept} points)`);
const wide=A.screenRectOf('torus');ok(inside(wide,freeRect(),2)&&wide.right-wide.left>innerWidth*.55,'and the section still fills most of the width '+fmt(wide));
A.setApart(false);await settle();ok(!underMarker(),'nor of the whole section');
return out;
