'use strict'

// Selección de pestañas
const tabProjects = document.querySelector('.Header-tabProjects')
const tabMenu = document.querySelector('.Header-tabMenu')

// Selección de vistas
const projectsView = document.querySelector('.Branding-view, .Editorial-view, .Produccion-view, .Web-view, .About-view')
const menuView = document.querySelector('.Menu-view')

// Mostrar proyectos
tabProjects.addEventListener('click', () => {

    projectsView.classList.add('is-active')
    menuView.classList.remove('is-active')

    tabProjects.classList.add('is-active')
    tabMenu.classList.remove('is-active')

})

// Mostrar menú
tabMenu.addEventListener('click', () => {

    menuView.classList.add('is-active')
    projectsView.classList.remove('is-active')

    tabMenu.classList.add('is-active')
    tabProjects.classList.remove('is-active')

})