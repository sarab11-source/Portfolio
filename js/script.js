function showSidebar(){
    let sidebar = document.getElementById("side");
    sidebar.style.display = "block"
}
function hideSidbar(){
    const sidbar=document.getElementById("side");
    sidbar.style.display="none";
}

const text = "Welcome to my Web Development Portfolio";
let i = 0;
const speed = 100;

function Writer() {
  if (i < text.length) {
    document.getElementById("text").innerHTML += text.charAt(i);
    i++;
    setTimeout(Writer, speed);
  }
}
document.addEventListener('DOMContentLoaded', Writer);

function project1(){
    document.getElementById("card1").style.height = "550" + "px"
    document.getElementById("card1").style.transition = "0.7s"
    document.getElementById("img1").style.opacity = "0.3"
    document.getElementById("b1").style.display = "block"
    document.getElementById("p1").innerText = 'Website about civil engineer in Syrian universities. It contains all universities with there books and projects.'
}
function noText1(){
   document.getElementById("card1").style.height = "260" + "px"
   document.getElementById("card1").style.transition = "1s"
    document.getElementById("img1").style.opacity = "1"
    document.getElementById("b1").style.display = "none"
    document.getElementById("p1").innerText = ''
}
function project2(){
    document.getElementById("card2").style.height = "550" + "px"
    document.getElementById("card2").style.transition = "0.7s"
    document.getElementById("img2").style.opacity = "0.3"
    document.getElementById("b2").style.display = "block"
    document.getElementById("p2").innerText = 'B4F is a program funded by the Aga Khan Network. This site contains an explanation about the program, its classes, and its stages.'
}
function noText2(){
   document.getElementById("card2").style.height = "260" + "px"
   document.getElementById("card2").style.transition = "1s"
    document.getElementById("img2").style.opacity = "1"
    document.getElementById("b2").style.display = "none"
    document.getElementById("p2").innerText = ''
}
function project3(){
    document.getElementById("card3").style.height = "550" + "px"
    document.getElementById("card3").style.transition = "0.7s"
    document.getElementById("img3").style.opacity = "0.3"
    document.getElementById("b3").style.display = "block"
    document.getElementById("p3").innerText = 'Sign language recognition is a system that uses AI techniques to analyze signals for people with hearing impairments and translate them to text.'
}
function noText3(){
   document.getElementById("card3").style.height = "260" + "px"
   document.getElementById("card3").style.transition = "1s"
    document.getElementById("img3").style.opacity = "1"
    document.getElementById("b3").style.display = "none"
    document.getElementById("p3").innerText = ''
}

