// Menu works without jQuery
var m=document.getElementById('menu');m.onclick=function(){m.setAttribute('aria-expanded',document.querySelector('nav').classList.toggle('open'))};
if(window.jQuery)jQuery(function($){
 $('#year').text(new Date().getFullYear());
 $(window).on('scroll',function(){$('#top').toggle(scrollY>300)});
 $('#top').on('click',function(){scrollTo({top:0,behavior:'smooth'})});
 if('IntersectionObserver'in window){var o=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){$(e.target).removeClass('wait');o.unobserve(e.target)}})});$('.reveal').addClass('wait').each(function(){o.observe(this)})}
 $('#contact').on('submit',function(e){e.preventDefault();var f=this,ok=true;
  $(f).find('input,textarea').each(function(){var v=$.trim(this.value),bad=!v||(this.type==='email'&&!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(v));$(this).attr('aria-invalid',bad);if(bad)ok=false});
  if(!ok){$('#status').text('Enter your name, a valid email and a message.');return}
  $('#status').text('Opening your email app.');
  location.href='mailto:siddalingeshkaradi@gmail.com?subject='+encodeURIComponent('Message from '+f.elements['name'].value)+'&body='+encodeURIComponent(f.elements.message.value+'\n\nReply to: '+f.elements.email.value)});
});