

const carosello = document.getElementById("carosello");
const rightBtn = document.getElementById("rightBtn");
const leftBtn = document.getElementById("leftBtn");

rightBtn.onclick = () => carosello.scrollLeft += 300;
leftBtn.onclick = () => carosello.scrollLeft -= 300;
