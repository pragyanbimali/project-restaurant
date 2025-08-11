import './style.css'
import { loadHomePage } from './page-load__home.js';
import { loadAboutPage } from './page-load__about.js';
import { loadMenuPage } from './page-load__menu.js';
    
loadHomePage();

const homeButton = document.querySelector(".home-btn");
homeButton.addEventListener("click", () => {
    loadHomePage();
    document.body.style.overflow = "visible";
});

const aboutButton = document.querySelector(".about-btn");
aboutButton.addEventListener("click", () => {
    loadAboutPage();
    document.body.style.overflow = "hidden";
});

const menuButton = document.querySelector(".menu-btn");
menuButton.addEventListener("click", ()=> {
    loadMenuPage();
    document.body.style.overflow = "hidden";
})