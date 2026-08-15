// nav scroll state
  const nav = document.getElementById('nav');
  window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 40);
  });

  // reveal on scroll
  const revealEls = document.querySelectorAll('.reveal');
  const io = new IntersectionObserver((entries) => {
    entries.forEach(e => { if (e.isIntersecting) e.target.classList.add('in'); });
  }, {threshold:0.12});
  revealEls.forEach(el => io.observe(el));

  // skill bars fill on view
  const bars = document.querySelectorAll('.bar-fill');
  const barIO = new IntersectionObserver((entries) => {
    entries.forEach(e => {
      if(e.isIntersecting){
        const w = e.target.getAttribute('data-w');
        e.target.style.width = w + '%';
      }
    });
  }, {threshold:0.4});
  bars.forEach(b => barIO.observe(b));

  // neural network canvas animation
  const canvas = document.getElementById('netcanvas');
  const ctx = canvas.getContext('2d');
  let W, H, nodes = [];
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function resize(){
    W = canvas.width = canvas.offsetWidth * devicePixelRatio;
    H = canvas.height = canvas.offsetHeight * devicePixelRatio;
  }
  function initNodes(){
    const count = Math.min(70, Math.floor((canvas.offsetWidth*canvas.offsetHeight)/16000));
    nodes = Array.from({length:count}).map(() => ({
      x: Math.random()*W, y: Math.random()*H,
      vx: (Math.random()-0.5)*0.25*devicePixelRatio,
      vy: (Math.random()-0.5)*0.25*devicePixelRatio,
      r: (Math.random()*1.6+0.8)*devicePixelRatio
    }));
  }
  const colors = ['139,124,255','47,230,200','255,180,84'];
  function draw(){
    ctx.clearRect(0,0,W,H);
    for(let i=0;i<nodes.length;i++){
      const n = nodes[i];
      n.x += n.vx; n.y += n.vy;
      if(n.x<0||n.x>W) n.vx*=-1;
      if(n.y<0||n.y>H) n.vy*=-1;
    }
    for(let i=0;i<nodes.length;i++){
      for(let j=i+1;j<nodes.length;j++){
        const a=nodes[i], b=nodes[j];
        const dx=a.x-b.x, dy=a.y-b.y;
        const dist = Math.sqrt(dx*dx+dy*dy);
        const maxDist = 150*devicePixelRatio;
        if(dist<maxDist){
          ctx.strokeStyle = `rgba(139,124,255,${(1-dist/maxDist)*0.18})`;
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.moveTo(a.x,a.y); ctx.lineTo(b.x,b.y); ctx.stroke();
        }
      }
    }
    for(let i=0;i<nodes.length;i++){
      const n = nodes[i];
      const c = colors[i % colors.length];
      ctx.fillStyle = `rgba(${c},0.75)`;
      ctx.beginPath();
      ctx.arc(n.x,n.y,n.r,0,Math.PI*2);
      ctx.fill();
    }
    if(!reduceMotion) requestAnimationFrame(draw);
  }
  function start(){
    resize(); initNodes(); draw();
  }
  window.addEventListener('resize', () => { resize(); initNodes(); });
  start();
