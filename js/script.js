console.log("AURELIA Loaded");

/* =========================================
   PREMIUM LOADER
========================================= */

window.addEventListener("load", () => {

    const loader = document.getElementById("loader");

    setTimeout(() => {

        loader.classList.add("hide");

    }, 2500);

});

/* =====================================
COMPONENT 03
NAVBAR SCROLL
===================================== */

const navbar = document.getElementById("navbar");

window.addEventListener("scroll",()=>{

if(window.scrollY>80){

navbar.style.transform="translateY(-10px)";

navbar.querySelector(".glass-nav").style.padding="14px 28px";

}

else{

navbar.style.transform="translateY(0)";

navbar.querySelector(".glass-nav").style.padding="18px 32px";

}

});


/* =========================================
   COMPONENT 04
   SCROLL PROGRESS
========================================= */

const progressBar = document.getElementById("scroll-progress");

window.addEventListener("scroll", () => {

    const scrollTop = window.scrollY;

    const pageHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const progress =
        (scrollTop / pageHeight) * 100;

    progressBar.style.width = progress + "%";

});


/* ===================================
COMPONENT 05
CUSTOM CURSOR
=================================== */

const cursor = document.getElementById("cursor");
const glow = document.getElementById("cursor-glow");

window.addEventListener("mousemove",(e)=>{

cursor.style.left=e.clientX+"px";
cursor.style.top=e.clientY+"px";

glow.style.left=e.clientX+"px";
glow.style.top=e.clientY+"px";

});

document.querySelectorAll("a,button").forEach(item=>{

item.addEventListener("mouseenter",()=>{

cursor.classList.add("cursor-hover");

});

item.addEventListener("mouseleave",()=>{

cursor.classList.remove("cursor-hover");

});

});

/* =====================================
SECTION 01
HERO PARALLAX
===================================== */

const heroImage = document.querySelector(".hero-image");

window.addEventListener("mousemove",(e)=>{

const x=(window.innerWidth/2-e.clientX)/35;

const y=(window.innerHeight/2-e.clientY)/35;

heroImage.style.transform=
`rotateY(${x}deg) rotateX(${-y}deg)`;

});

/* =====================================
SECTION 02
SCROLL REVEAL
===================================== */

const revealItems = document.querySelectorAll(
".story-image,.story-content"
);

const observer = new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.classList.add("show");

}

});

},{
threshold:.3
});

revealItems.forEach(item=>observer.observe(item));


/*======================================
SECTION 03
3D CARD TILT
======================================*/

document.querySelectorAll(".menu-card").forEach(card=>{

card.addEventListener("mousemove",(e)=>{

const rect=card.getBoundingClientRect();

const x=e.clientX-rect.left;

const y=e.clientY-rect.top;

const rotateY=((x/rect.width)-0.5)*12;

const rotateX=((y/rect.height)-0.5)*-12;

card.style.transform=
`perspective(900px)
rotateX(${rotateX}deg)
rotateY(${rotateY}deg)
translateY(-10px)`;

});

card.addEventListener("mouseleave",()=>{

card.style.transform="rotateX(0) rotateY(0)";

});

});


/*=====================================
SECTION 04
REVEAL
=====================================*/

const featureCards=document.querySelectorAll(".feature-card");

const featureObserver=new IntersectionObserver((entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.animate([

{
opacity:0,
transform:"translateY(80px)"
},

{
opacity:1,
transform:"translateY(0)"
}

],{

duration:800,
fill:"forwards"

});

}

});

},{
threshold:.25
});

featureCards.forEach(card=>{

featureObserver.observe(card);

});

/*======================================
SECTION 05
HORIZONTAL SCROLL
======================================*/

const gallerySection=document.querySelector(".gallery-section");
const galleryTrack=document.querySelector(".gallery-track");

window.addEventListener("scroll",()=>{

const rect=gallerySection.getBoundingClientRect();

const start=window.innerHeight;

const end=-gallerySection.offsetHeight+window.innerHeight;

if(rect.top<=start && rect.bottom>=0){

const progress=(start-rect.top)/(start-end);

const move=progress*1800;

galleryTrack.style.transform=`translateX(-${move}px)`;

}

});

/*======================================
SECTION 06
TIMELINE PROGRESS
======================================*/

const timeline=document.querySelector(".timeline");
const progress=document.querySelector(".timeline-progress");

window.addEventListener("scroll",()=>{

const rect=timeline.getBoundingClientRect();

const total=timeline.offsetHeight;

const visible=window.innerHeight-rect.top;

let percent=(visible/total)*100;

percent=Math.max(0,Math.min(percent,100));

progress.style.height=percent+"%";

});


/*======================================
SECTION 07
MOUSE PARALLAX
======================================*/

const wrapper = document.querySelector(".ingredient-wrapper");

wrapper.addEventListener("mousemove",(e)=>{

const cards=document.querySelectorAll(".ingredient-card");

cards.forEach((card,index)=>{

const speed=(index+1)*8;

const x=(window.innerWidth/2-e.clientX)/speed;
const y=(window.innerHeight/2-e.clientY)/speed;

card.style.transform=`translate(${x}px,${y}px)`;

});

});

wrapper.addEventListener("mouseleave",()=>{

document.querySelectorAll(".ingredient-card").forEach(card=>{

card.style.transform="translate(0,0)";

});

});


/*======================================
SECTION 08
COUNTER
======================================*/

const counters=document.querySelectorAll(".counter");

const counterObserver=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(!entry.isIntersecting) return;

const counter=entry.target;

const target=+counter.dataset.target;

let count=0;

const speed=target/120;

const update=()=>{

count+=speed;

if(count<target){

counter.innerText=Math.floor(count).toLocaleString();

requestAnimationFrame(update);

}else{

counter.innerText=target.toLocaleString()+"+";

}

};

update();

counterObserver.unobserve(counter);

});

},{threshold:.5});

counters.forEach(counter=>counterObserver.observe(counter));

/*======================================
SECTION 09
MOUSE DEPTH
======================================*/

const wall=document.querySelector(".testimonial-wall");

wall.addEventListener("mousemove",(e)=>{

document.querySelectorAll(".review").forEach((card,index)=>{

const speed=(index+1)*18;

const x=(window.innerWidth/2-e.clientX)/speed;

const y=(window.innerHeight/2-e.clientY)/speed;

card.style.marginLeft=x+"px";
card.style.marginTop=y+"px";

});

});

wall.addEventListener("mouseleave",()=>{

document.querySelectorAll(".review").forEach(card=>{

card.style.marginLeft="0";
card.style.marginTop="0";

});

});


/*======================================
SECTION 10
SPOTLIGHT
======================================*/

const light=document.querySelector(".chef-light");

window.addEventListener("mousemove",(e)=>{

light.style.left=e.clientX+"px";

light.style.top=e.clientY+"px";

});

/*======================================
SECTION 11
SPOTLIGHT
======================================*/

const spotlight=document.querySelector(".spotlight");
const reserve=document.querySelector(".reserve-section");

reserve.addEventListener("mousemove",(e)=>{

const rect=reserve.getBoundingClientRect();

spotlight.style.left=(e.clientX-rect.left)+"px";
spotlight.style.top=(e.clientY-rect.top)+"px";

});


/*======================================
SECTION 12
FAQ
======================================*/

document.querySelectorAll(".faq-btn").forEach(btn=>{

btn.addEventListener("click",()=>{

const item=btn.parentElement;

document.querySelectorAll(".faq-item").forEach(faq=>{

if(faq!==item){

faq.classList.remove("active");

}

});

item.classList.toggle("active");

});

});

/*======================================
SECTION 14
BACK TO TOP
======================================*/

const backTop=document.getElementById("backTop");

backTop.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

};

window.addEventListener("scroll",()=>{

backTop.style.opacity=

window.scrollY>600?1:0;

});