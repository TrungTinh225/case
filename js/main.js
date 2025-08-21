const btnMenu = document.getElementById('header_menu_btn');
const icon = document.querySelector('button.header_menu_btn i');
const menu = document.getElementById('header_menu');

btnMenu.addEventListener('click', () => {
    icon.classList.toggle('active');
    menu.classList.toggle('show');
});