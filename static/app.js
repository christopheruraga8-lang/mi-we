/*Código para el boton tipo hamburguesa*/

document.addEventListener('DOMContentLoaded', ()=> {
    const burger =document.querySelector('.burger');
    const navlinks = document.querySelector('.nav-links');

    burger.addEventListener('Cilck', () => {
    navlinks.classList.toggle('active');
    });
});
