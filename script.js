// ==========================
// TravelVerse JavaScript Part 1
// ==========================

// ---------- LOGIN & SIGNUP ----------

const loginTab = document.getElementById("loginTab");
const signupTab = document.getElementById("signupTab");

const loginForm = document.getElementById("loginForm");
const signupForm = document.getElementById("signupForm");

signupForm.style.display = "none";

loginTab.onclick = () => {
    loginForm.style.display = "block";
    signupForm.style.display = "none";
}

signupTab.onclick = () => {
    signupForm.style.display = "block";
    loginForm.style.display = "none";
}

// ---------- DARK MODE ----------

const themeBtn = document.getElementById("themeBtn");

themeBtn.onclick = () => {

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeBtn.innerHTML = "☀️";
    }else{
        themeBtn.innerHTML = "🌙";
    }

}

// ---------- HERO BUTTON ----------

const exploreBtn = document.querySelector(".mainBtn");

exploreBtn.onclick = () => {

    document
    .getElementById("destinations")
    .scrollIntoView({
        behavior:"smooth"
    });

}

// ---------- SEARCH ----------

const search = document.getElementById("search");

search.addEventListener("keyup",()=>{

const cards=document.querySelectorAll("#destinations .card");

cards.forEach(card=>{

const text=card.innerText.toLowerCase();

if(text.includes(search.value.toLowerCase())){

card.style.display="block";

}else{

card.style.display="none";

}

});

});

// ---------- BACK TO TOP ----------

const topBtn=document.getElementById("topBtn");

window.onscroll=()=>{

if(window.scrollY>500){

topBtn.style.display="block";

}else{

topBtn.style.display="none";

}

}

topBtn.onclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

}
// ==========================
// TravelVerse JavaScript Part 2
// ==========================

// ---------- CART ----------

let cart = [];
let total = 0;

const cartItems = document.getElementById("cartItems");
const totalPrice = document.getElementById("totalPrice");
const itemCount = document.getElementById("itemCount");

const buttons = document.querySelectorAll(".addCart");

buttons.forEach(button => {

button.onclick = () => {

const name = button.dataset.name;
const price = Number(button.dataset.price);

cart.push({
name,
price
});

updateCart();

alert(name + " added to cart!");

}

});

// ---------- UPDATE CART ----------

function updateCart(){

cartItems.innerHTML = "";

total = 0;

cart.forEach(item=>{

const li = document.createElement("li");

li.innerHTML = `🌍 ${item.name} - $${item.price}`;

cartItems.appendChild(li);

total += item.price;

});

if(cart.length===0){

cartItems.innerHTML="<li>No items selected.</li>";

}

itemCount.innerHTML = cart.length;

totalPrice.innerHTML = total;

}

// ---------- CLEAR CART ----------

document
.getElementById("clearCart")
.onclick = ()=>{

cart=[];

updateCart();

}

// ---------- CHECKOUT ----------

document
.getElementById("checkoutBtn")
.onclick = ()=>{

if(cart.length===0){

alert("Your cart is empty!");

return;

}

document
.getElementById("checkoutPopup")
.style.display="flex";

}

// ---------- CLOSE POPUP ----------

document
.getElementById("closePopup")
.onclick = ()=>{

document
.getElementById("checkoutPopup")
.style.display="none";

cart=[];

updateCart();

}

// ---------- HOTEL SORT ----------

const hotelSort = document.getElementById("hotelSort");

hotelSort.onchange = ()=>{

const hotelCards =
Array.from(
document.querySelectorAll("#hotels .card")
);

hotelCards.sort((a,b)=>{

const priceA = Number(
a.innerText.match(/\d+/)[0]
);

const priceB = Number(
b.innerText.match(/\d+/)[0]
);

if(hotelSort.selectedIndex===0){

return priceA-priceB;

}else{

return priceB-priceA;

}

});

const container =
document.querySelector("#hotels .cards");

container.innerHTML="";

hotelCards.forEach(card=>{

container.appendChild(card);

});

}
// ==========================
// TravelVerse JavaScript Part 3
// ==========================

// ---------- REMEMBER DARK MODE ----------

if(localStorage.getItem("theme")=="dark"){
    document.body.classList.add("dark");
    themeBtn.innerHTML="☀️";
}

themeBtn.onclick=()=>{

    document.body.classList.toggle("dark");

    if(document.body.classList.contains("dark")){
        themeBtn.innerHTML="☀️";
        localStorage.setItem("theme","dark");
    }else{
        themeBtn.innerHTML="🌙";
        localStorage.setItem("theme","light");
    }

}

// ---------- LOGIN VALIDATION ----------

const loginButton =
document.querySelector("#loginForm button");

loginButton.onclick=()=>{

const inputs=
document.querySelectorAll("#loginForm input");

if(inputs[0].value==""||inputs[1].value==""){

alert("Please fill in all login details.");

}else{

alert("Welcome to TravelVerse! 🌍");

}

}

// ---------- SIGNUP VALIDATION ----------

const signupButton=
document.querySelector("#signupForm button");

signupButton.onclick=()=>{

const inputs=
document.querySelectorAll("#signupForm input");

if(
inputs[0].value==""||
inputs[1].value==""||
inputs[2].value==""||
inputs[3].value==""||
inputs[4].value==""
){

alert("Please complete every field.");

return;

}

if(inputs[3].value!=inputs[4].value){

alert("Passwords do not match!");

return;

}

alert("Account created successfully! 🎉");

signupForm.style.display="none";
loginForm.style.display="block";

}

// ---------- FAVOURITE DESTINATIONS ----------

const destinationCards=
document.querySelectorAll("#destinations .card");

destinationCards.forEach(card=>{

const heart=document.createElement("button");

heart.innerHTML="🤍";

heart.style.marginTop="10px";

heart.onclick=()=>{

if(heart.innerHTML=="🤍"){

heart.innerHTML="❤️";

}else{

heart.innerHTML="🤍";

}

}

card.appendChild(heart);

});

// ---------- BUTTON RIPPLE ----------

const allButtons=
document.querySelectorAll("button");

allButtons.forEach(btn=>{

btn.addEventListener("click",()=>{

btn.style.transform="scale(.92)";

setTimeout(()=>{

btn.style.transform="";

},150);

});

});
// ==========================
// TravelVerse JavaScript Part 4
// ==========================

// ---------- TOAST NOTIFICATION ----------

const toast = document.createElement("div");

toast.style.position = "fixed";
toast.style.top = "20px";
toast.style.right = "20px";
toast.style.padding = "15px 25px";
toast.style.background = "#00c853";
toast.style.color = "white";
toast.style.borderRadius = "12px";
toast.style.fontWeight = "bold";
toast.style.display = "none";
toast.style.zIndex = "99999";
toast.style.boxShadow = "0 0 15px rgba(0,0,0,.3)";

document.body.appendChild(toast);

function showToast(message){

    toast.innerHTML = message;

    toast.style.display = "block";

    setTimeout(()=>{

        toast.style.display = "none";

    },2500);

}

// ---------- RANDOM TRAVEL QUOTES ----------

const quotes=[

"🌍 Travel is the only thing you buy that makes you richer.",

"✈️ Adventure awaits!",

"🏖 Collect memories, not things.",

"🗺 Explore the world one trip at a time.",

"🌄 Every journey begins with one booking."

];

window.addEventListener("load",()=>{

showToast(

quotes[Math.floor(Math.random()*quotes.length)]

);

});

// ---------- COUNTDOWN TO HOLIDAY ----------

const footer=document.querySelector("footer");

const days=Math.floor(Math.random()*90)+10;

const countdown=document.createElement("p");

countdown.innerHTML="🎉 Your dream holiday could be only <b>"+days+"</b> days away!";

footer.appendChild(countdown);

// ---------- BUTTON HOVER SOUND EFFECT (Visual) ----------

document.querySelectorAll("button").forEach(btn=>{

btn.addEventListener("mouseenter",()=>{

btn.style.filter="brightness(115%)";

});

btn.addEventListener("mouseleave",()=>{

btn.style.filter="brightness(100%)";

});

});

// ---------- WELCOME MESSAGE ----------

setTimeout(()=>{

showToast("✈️ Welcome to TravelVerse!");

},3000);

// ---------- DOUBLE CLICK LOGO ----------

const logo=document.querySelector("nav h1");

logo.ondblclick=()=>{

window.scrollTo({

top:0,

behavior:"smooth"

});

showToast("🌍 Back to Home!");

}

// ---------- SMOOTH SECTION FADE ----------

const sections=document.querySelectorAll("section");

const observer=new IntersectionObserver(entries=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.style.opacity="1";

entry.target.style.transform="translateY(0)";

}

});

});

sections.forEach(sec=>{

sec.style.opacity="0";

sec.style.transform="translateY(40px)";

sec.style.transition="1s";

observer.observe(sec);

});

// ---------- FINISHED ----------

console.log("🌍 TravelVerse Loaded Successfully!");
