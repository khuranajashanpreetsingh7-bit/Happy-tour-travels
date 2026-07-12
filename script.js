// Smooth Scrolling

document.querySelectorAll('a[href^="#"]').forEach(anchor => {

```
anchor.addEventListener('click', function(e) {

    e.preventDefault();

    const target = document.querySelector(
        this.getAttribute('href')
    );

    if(target){

        target.scrollIntoView({
            behavior: 'smooth'
        });

    }

});
```

});

// Header Shadow Effect

window.addEventListener('scroll', () => {

```
const header = document.querySelector('header');

if(window.scrollY > 50){

    header.style.boxShadow =
    "0 5px 20px rgba(0,0,0,0.15)";

} else {

    header.style.boxShadow =
    "0 2px 10px rgba(0,0,0,0.08)";

}
```

});

// Reveal Sections On Scroll

const sections = document.querySelectorAll(
'.about, .packages, .fleet, .gallery, .contact'
);

sections.forEach(section => {

```
section.style.opacity = "0";
section.style.transform = "translateY(40px)";
section.style.transition = "all 0.8s ease";
```

});

function revealSections(){

```
const windowHeight = window.innerHeight;

sections.forEach(section => {

    const top = section.getBoundingClientRect().top;

    if(top < windowHeight - 100){

        section.style.opacity = "1";
        section.style.transform = "translateY(0)";

    }

});
```

}

window.addEventListener('scroll', revealSections);

revealSections();

// Back To Top Button

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

document.body.appendChild(topBtn);

topBtn.style.position = "fixed";
topBtn.style.bottom = "90px";
topBtn.style.right = "20px";
topBtn.style.width = "50px";
topBtn.style.height = "50px";
topBtn.style.border = "none";
topBtn.style.borderRadius = "50%";
topBtn.style.background = "#0d6efd";
topBtn.style.color = "#fff";
topBtn.style.fontSize = "20px";
topBtn.style.cursor = "pointer";
topBtn.style.display = "none";
topBtn.style.zIndex = "999";

window.addEventListener("scroll", () => {

```
if(window.scrollY > 300){

    topBtn.style.display = "block";

} else {

    topBtn.style.display = "none";

}
```

});

topBtn.addEventListener("click", () => {

```
window.scrollTo({
    top:0,
    behavior:"smooth"
});
```

});

// Card Hover Animation

const cards = document.querySelectorAll('.card');

cards.forEach(card => {

```
card.addEventListener('mouseenter', () => {

    card.style.transform =
    "translateY(-10px) scale(1.02)";

});

card.addEventListener('mouseleave', () => {

    card.style.transform =
    "translateY(0) scale(1)";

});
```

});

// Welcome Message

window.addEventListener('load', () => {

```
console.log(
    "Welcome To Happy Tour & Travels"
);
```

});
