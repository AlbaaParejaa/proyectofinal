'use strict';

(() => {

    // Selección de contenidos
    const produccionProject = document.querySelectorAll(`.Produccion-project`)
    const produccionContent = document.querySelectorAll(`.Produccion-content`)

    // Abrir o cerrar el contenido
    const handleProjectClick = (i) => {

        const content = produccionContent[i]
        const project = produccionProject[i]

        const isOpen = content.classList.contains('is-visible')

        // Cerrar proyecto antes de abrir
        produccionContent.forEach((item) => {
            item.classList.remove('is-visible')
        })

        produccionProject.forEach((item) => {
            item.classList.remove('is-active')
        })

        if (!isOpen) {

            content.classList.add('is-visible')
            project.classList.add('is-active')

            // Desplaza al contenido abierto
            content.scrollIntoView({ behavior: 'smooth', block: 'start' })
        }
    }

    // Gestionar el clic de cada proyecto
    const handleClick = (i) => {
        handleProjectClick(i)
    }

    // Clic a cada proyecto
    produccionProject.forEach((project, i) => {
        project.addEventListener('click', () => handleClick(i))
    })

})()