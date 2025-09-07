import { navTemplate, initNav } from "./nav/navTemplate.js";

document.getElementById("headerNavbar").innerHTML = navTemplate;

initNav();

import { footTemplate } from "./footer/footTemplate.js";

document.getElementById("footer").innerHTML = footTemplate;
