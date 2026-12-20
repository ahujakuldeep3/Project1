const sky = document.querySelector('canvas'), ctx = sky.getContext('2d');
const motion = matchMedia('(prefers-reduced-motion: reduce)');
const stars = Array.from({length:350},()=>[Math.random(),Math.random(),Math.random()]);
let frame;
function draw(time=0){
  const w=innerWidth,h=innerHeight;
  ctx.clearRect(0,0,w,h);
  ctx.fillStyle='#fff3ce';
  for(const [x,y,r] of stars){
    ctx.globalAlpha=(.63+.32*Math.sin(time*.0015+x*100))*(1-y*.75);
    ctx.beginPath();
    ctx.arc(x*w,y*h,.35+r*r*1.1,0,Math.PI*2);
    ctx.fill();
  }
  ctx.globalAlpha=1;
  ['#74315c','#472551','#281d40','#13162e'].forEach((color,i)=>{
    ctx.fillStyle=color;
    ctx.beginPath();
    ctx.moveTo(0,h);
    for(let x=0;x<=w+2;x+=2){
      const u=x/w;
      const ridge=.88+i*.047-.19*Math.pow(2*u-1,2)
        +.04*Math.sin(10*u+4*i)+.014*Math.sin(29*u+i)+.004*Math.cos(95*u+i);
      ctx.lineTo(x,h*ridge);
    }
    ctx.lineTo(w,h);
    ctx.fill();
  });
  if(!motion.matches) frame=requestAnimationFrame(draw);
}
function resize(){
  cancelAnimationFrame(frame);
  const scale=Math.min(devicePixelRatio,2);
  sky.width=innerWidth*scale;
  sky.height=innerHeight*scale;
  ctx.scale(scale,scale);
  draw();
}
addEventListener('resize',resize);
motion.addEventListener('change',resize);
resize();
