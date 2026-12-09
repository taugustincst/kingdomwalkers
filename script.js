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
    window.location.href='mailto:deepriebe@hotmail.com?subject='+subject+'&body='+body;
  });}
});
