const iconeHambourger = document.querySelector(".icone_menu_hamburger");
const imageBurger = document.querySelector(".icone_menu_hamburger img")
let menu = document.querySelector(".menu_hamburger")
const body = document.querySelector("main")
iconeHambourger.addEventListener("click",function (){
    menu.classList.toggle("active")
    const estActive = menu.classList.contains("active");

    imageBurger.classList = estActive ? imageBurger.setAttribute("src", "images/menu_hamburgernoir.png") : imageBurger.setAttribute("src", "images/menu_hamburger.png")
})

body.addEventListener("click", function (){
    menu.classList.remove("active");
    imageBurger.setAttribute("src", "images/menu_hamburger.png")
})

// exercice d'application de sur les evenements

const btnContact = document.querySelector(".contact-header");

btnContact.addEventListener('click', function(){
    // console.log(e.type);
    // console.log(e.target);
    // console.log(e.currentTarget);
    // console.log(e.timeStamp);
    // console.log(e.isTrusted);
    console.log(event.target)
})


