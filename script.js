// Hamburger menu
const hamburger = document.getElementById('hamburger');
const navLinks = document.getElementById('nav-links');
hamburger.addEventListener('click',()=>{navLinks.classList.toggle('active');});

// Dark/Light toggle
const themeToggle = document.getElementById('theme-toggle');
themeToggle.addEventListener('click',()=>{document.body.classList.toggle('light');themeToggle.textContent=document.body.classList.contains('light')?'🌞':'🌙';});

// Typing animation
const typingElement=document.querySelector('.typing');
const typingRoleElement=document.querySelector('.typing-role');
const nameText='JOHN CARL ESPEJO';
const roles=['FRONT END DESIGNER','UI DEVELOPER','WEB ENTHUSIAST'];
let charIndex=0,roleIndex=0,typingSpeed=100,deletingSpeed=50,delayBetweenRoles=1500;
function typeName(){if(charIndex<nameText.length){typingElement.textContent+=nameText.charAt(charIndex);charIndex++;setTimeout(typeName,typingSpeed);}else{setTimeout(typeRole,delayBetweenRoles);}}
function typeRole(){let role=roles[roleIndex],roleCharIndex=0;function typeRoleChars(){if(roleCharIndex<role.length){typingRoleElement.textContent+=role.charAt(roleCharIndex);roleCharIndex++;setTimeout(typeRoleChars,typingSpeed);}else{setTimeout(deleteRole,delayBetweenRoles);}}function deleteRole(){if(typingRoleElement.textContent.length>0){typingRoleElement.textContent=typingRoleElement.textContent.slice(0,-1);setTimeout(deleteRole,deletingSpeed);}else{roleIndex=(roleIndex+1)%roles.length;setTimeout(typeRoleChars,typingSpeed);}}typeRoleChars();}
typeName();

// Animate skills and fade-in
const skillFills=document.querySelectorAll('.skill-fill');
const skillSection=document.getElementById('skills');
const sections=document.querySelectorAll('.section-fade');

function animateSkills(){const sectionPos=skillSection.getBoundingClientRect().top;const screenPos=window.innerHeight/1.3;if(sectionPos<screenPos){skillFills.forEach(fill=>{fill.style.width=fill.getAttribute('data-skill');} );window.removeEventListener('scroll',animateSkills);}}
function fadeInOnScroll(){sections.forEach(section=>{const sectionTop=section.getBoundingClientRect().top;const screenHeight=window.innerHeight/1.3;if(sectionTop<screenHeight){section.classList.add('visible');}});}
window.addEventListener('scroll',()=>{fadeInOnScroll();animateSkills();});
window.addEventListener('load',()=>{fadeInOnScroll();animateSkills();});

// Contact form demo
document.getElementById('contact-form').addEventListener('submit',e=>{e.preventDefault();alert('Thank you!');e.target.reset();});