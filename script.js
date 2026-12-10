document.addEventListener('DOMContentLoaded',function(){
  var t=document.getElementById('navToggle'),n=document.getElementById('mainNav');
  if(t&&n){t.addEventListener('click',function(){n.classList.toggle('open');});}
  var y=document.getElementById('year');if(y){y.textContent=new Date().getFullYear();}
  var f=document.getElementById('contactForm');
  if(f){f.addEventListener('submit',function(e){
    e.preventDefault();
    var name=document.getElementById('cf-name').value.trim(),
        email=document.getElementById('cf-email').value.trim(),
        msg=document.getElementById('cf-msg').value.trim(),
        subject=encodeURIComponent('Website message from '+name),
        body=encodeURIComponent(msg+'\n\n— '+name+' ('+email+')');
    window.location.href='mailto:admin@kingdomwalkers.com?subject='+subject+'&body='+body;
  });}
  var sl=document.getElementById('heroSlider');
  if(sl){
    var slides=sl.querySelectorAll('.slide'),dots=document.getElementById('slDots'),cur=0,timer=null;
    slides.forEach(function(_,i){
      var d=document.createElement('button');d.className='sl-dot'+(i===0?' active':'');d.setAttribute('aria-label','Photo '+(i+1));
      d.addEventListener('click',function(){go(i);restart();});dots.appendChild(d);
    });
    function go(i){slides[cur].classList.remove('active');dots.children[cur].classList.remove('active');cur=(i+slides.length)%slides.length;slides[cur].classList.add('active');dots.children[cur].classList.add('active');}
    function restart(){if(timer)clearInterval(timer);timer=setInterval(function(){go(cur+1);},5000);}
    document.getElementById('slPrev').addEventListener('click',function(){go(cur-1);restart();});
    document.getElementById('slNext').addEventListener('click',function(){go(cur+1);restart();});
    sl.addEventListener('mouseenter',function(){if(timer)clearInterval(timer);});
    sl.addEventListener('mouseleave',restart);
    restart();
  }
});
