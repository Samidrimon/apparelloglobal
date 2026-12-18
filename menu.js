(function(){
var b=document.querySelector('.menu-btn'),n=document.getElementById('nav');
if(!b||!n)return;
function set(o){n.classList.toggle('open',o);b.setAttribute('aria-expanded',o);b.setAttribute('aria-label',o?'Close menu':'Open menu')}
b.addEventListener('click',function(){set(!n.classList.contains('open'))});
n.addEventListener('click',function(e){if(e.target.closest('a'))set(false)});
document.addEventListener('keydown',function(e){if(e.key==='Escape')set(false)});
document.addEventListener('click',function(e){if(!e.target.closest('header'))set(false)});
})();
(function(){
var nav=document.getElementById('nav');if(!nav)return;
var pill=document.createElement('span');pill.className='nav-pill still';pill.setAttribute('aria-hidden','true');nav.insertBefore(pill,nav.firstChild);
var links=[].slice.call(nav.querySelectorAll('a:not(.navcta)'));
function place(a){pill.style.width=a.offsetWidth+'px';pill.style.height=a.offsetHeight+'px';pill.style.transform='translate('+a.offsetLeft+'px,'+a.offsetTop+'px)';pill.style.opacity='1'}
function rest(){var a=nav.querySelector('a[aria-current="page"]:not(.navcta)');if(a)place(a);else pill.style.opacity='0'}
links.forEach(function(a){a.addEventListener('mouseenter',function(){place(a)});a.addEventListener('focus',function(){place(a)});a.addEventListener('blur',rest)});
nav.addEventListener('mouseleave',rest);
function init(){rest();requestAnimationFrame(function(){requestAnimationFrame(function(){pill.classList.remove('still')})})}
init();
window.addEventListener('load',function(){pill.classList.add('still');rest();requestAnimationFrame(function(){requestAnimationFrame(function(){pill.classList.remove('still')})})});
window.addEventListener('resize',function(){pill.classList.add('still');rest()});
if(document.fonts&&document.fonts.ready)document.fonts.ready.then(function(){pill.classList.add('still');rest();requestAnimationFrame(function(){requestAnimationFrame(function(){pill.classList.remove('still')})})});
})();
