const menulcon = document.querySelector('#menu-icon') ;
const navbar = document.querySelector('.navbar');

menulcon.onclick = () => {
    menulcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
}