document.getElementById('year').textContent=new Date().getFullYear();const ov=document.getElementById('overlay'),large=document.getElementById('large'),topbtn=document.getElementById('top');let 
  
  focusBack;function zoom(img){focusBack=img;large.src=img.src;large.alt=img.alt;ov.classList.add('open');document.getElementById('close').focus()}function closeZoom()

{ov.classList.remove('open');large.removeAttribute('src');if(focusBack)focusBack.focus()}document.querySelectorAll('.zoomable').forEach(img=>{img.addEventListener('click',()=>zoom(img));img.addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();zoom(img)}})});document.getElementById('close').addEventListener('click',closeZoom);ov.addEventListener('click',e=>{if(e.target===ov)closeZoom()});document.addEventListener('keydown',e=>{if(e.key==='Escape'&&ov.classList.contains('open'))closeZoom()});window.addEventListener('scroll',()=>topbtn.classList.toggle('show',scrollY>320),{passive:true});topbtn.addEventListener('click',()=>scrollTo({top:0,behavior:'smooth'}));
// Mobile Navigation Menu

const menuToggle = document.getElementById("menuToggle");
const mobileNav = document.getElementById("mobileNav");

if (menuToggle && mobileNav) {
  menuToggle.addEventListener("click", function () {
    const isOpen = mobileNav.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", String(isOpen));
  });

  mobileNav.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", function () {
      mobileNav.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
    });
  });
}
