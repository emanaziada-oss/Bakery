import { navTemplate, initNav } from "../nav/navTemplate.js";

document.getElementById("headerNavbar").innerHTML = navTemplate;

initNav();

document.getElementById("home").classList.remove("active");
document.getElementById("about").classList.add("active");


import { footTemplate } from "../footer/footTemplate.js";

document.getElementById("footer").innerHTML = footTemplate;