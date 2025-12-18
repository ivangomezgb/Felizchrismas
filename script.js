// Genera copos de nieve y luces en el árbol
(function(){
  const snowRoot = document.querySelector('.snow');
  const tree = document.querySelector('.tree');

  // Crear copos de nieve
  const flakes = 40;
  for(let i=0;i<flakes;i++){
    const s = document.createElement('span');
    const delay = Math.random()*-20;
    s.style.left = Math.random()*100 + '%';
    s.style.width = (Math.random()*4+2)+'px';
    s.style.height = s.style.width;
    s.style.opacity = (0.4+Math.random()*0.7).toFixed(2);
    s.style.animationDuration = (6+Math.random()*8)+'s';
    s.style.animationDelay = delay+'s';
    s.style.transform = `translateY(${ -Math.random()*200 }px)`;
    s.style.background = 'rgba(255,255,255,0.95)';
    s.style.borderRadius = '50%';
    s.style.filter = 'drop-shadow(0 2px 3px rgba(0,0,0,0.15))';
    s.className = 'flake';
    s.style.top = (-Math.random()*100)+'px';
    s.style.left = (Math.random()*100)+'%';
    s.style.animationName = 'faller';
    snowRoot.appendChild(s);
  }

  // Añadir luces al azar en cada capa
  function addLights(){
    const colors = ['#ffd76b','#ff5c5c','#6be6ff','#ffd6f0','#9bff7a'];
    document.querySelectorAll('.layer').forEach(layer =>{
      const rect = layer.getBoundingClientRect();
      // crear 8 luces por capa
      for(let i=0;i<8;i++){
        const l = document.createElement('span');
        l.className = 'light';
        const x = 12 + Math.random()*76; // porcentaje dentro de la capa
        const y = 8 + Math.random()*84;
        l.style.left = x + '%';
        l.style.top = y + '%';
        l.style.background = colors[Math.floor(Math.random()*colors.length)];
        l.style.animationDuration = (0.9 + Math.random()*1.4) + 's';
        l.style.boxShadow = `0 0 12px ${l.style.background}`;
        // timing offset para que titilen distinto
        l.style.animationDelay = (Math.random()*1.2)+'s';
        layer.appendChild(l);
      }
    })
  }

  // Esperar a que se renderice para posicionar
  window.addEventListener('load', addLights);
  window.addEventListener('resize', ()=>{
    // limpiar y regenerar luces
    document.querySelectorAll('.layer .light').forEach(n=>n.remove());
    addLights();
  });
})();
