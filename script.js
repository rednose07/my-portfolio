// Certificate previews: id -> [title, image path]
var CERTS = {
  "tutedude": [
    "Python course – Tutedude",
    "images/certificates/tutedude.jpg"
  ],
  "java": [
    "Java – IIT Bombay Spoken Tutorial",
    "images/certificates/java.jpg"
  ],
  "cpp": [
    "C++ – IIT Bombay Spoken Tutorial",
    "images/certificates/cpp.jpg"
  ],
  "py343": [
    "Python 3.4.3 – IIT Bombay Spoken Tutorial",
    "images/certificates/py343.jpg"
  ],
  "automation": [
    "Python for Automation – IIT Bombay Spoken Tutorial",
    "images/certificates/automation.jpg"
  ],
  "ml": [
    "Python for Machine Learning – IIT Bombay Spoken Tutorial",
    "images/certificates/ml.jpg"
  ],
  "php": [
    "PHP and MySQL – IIT Bombay Spoken Tutorial",
    "images/certificates/php.jpg"
  ],
  "postgres": [
    "RDBMS PostgreSQL – IIT Bombay Spoken Tutorial",
    "images/certificates/postgres.jpg"
  ],
  "research": [
    "Research Writing Workshop – GateMate",
    "images/certificates/research.jpg"
  ],
  "nism": [
    "National Financial Literacy Quiz – NISM and SEBI",
    "images/certificates/nism.jpg"
  ],
  "codtech": [
    "Python Programming Internship – Codtech IT Solutions",
    "images/certificates/codtech.jpg"
  ],
  "skill": [
    "Web Development Internship – Skill Internship",
    "images/certificates/skill.jpg"
  ],
  "cyber": [
    "Summer Entrepreneurship–II (Cyber Security) – Edulogy Institute",
    "images/certificates/cyber.jpg"
  ]
};

(function(){
  var root=document.documentElement,btn=document.getElementById('theme');
  btn.addEventListener('click',function(){
    var d=root.getAttribute('data-theme')==='dark'||(!root.getAttribute('data-theme')&&matchMedia('(prefers-color-scheme: dark)').matches);
    root.setAttribute('data-theme',d?'light':'dark');
  });
  if('IntersectionObserver' in window&&!matchMedia('(prefers-reduced-motion: reduce)').matches){
    root.classList.add('js');
    var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{threshold:.08});
    document.querySelectorAll('.rv').forEach(function(el){io.observe(el)});
  }
})();

(function(){
  var lb=document.getElementById('lb'),im=document.getElementById('lbimg'),cap=document.getElementById('lbcap'),x=document.getElementById('lbx'),last=null;
  function open(id,from){var c=CERTS[id];if(!c)return;last=from;im.src=c[1];im.alt=c[0]+' certificate';cap.textContent=c[0];lb.hidden=false;document.body.style.overflow='hidden';x.focus()}
  function close(){lb.hidden=true;im.removeAttribute('src');document.body.style.overflow='';if(last)last.focus()}
  document.addEventListener('click',function(e){var b=e.target.closest('[data-cert]');if(b){open(b.getAttribute('data-cert'),b)}});
  x.addEventListener('click',close);
  lb.addEventListener('click',function(e){if(e.target===lb)close()});
  document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!lb.hidden)close()});
})();
