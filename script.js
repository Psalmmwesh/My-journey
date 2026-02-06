const menuOpenButton = document.querySelector("#open-button");
const menuCloseButton = document.querySelector("#close-button");

menuOpenButton.addEventListener("click", () => {
    // toggle mobile menu visibility
                document.body.classList.toggle("show-mobile-menu");
});

    //close menu to close menu
menuCloseButton.addEventListener("click", () => menuOpenButton.click());