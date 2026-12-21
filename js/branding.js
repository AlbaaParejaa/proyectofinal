'use strict';

(() => {

    // Selección de contenidos
    const brandingProject = document.querySelectorAll(`.Branding-project`)
    const brandingContent = document.querySelectorAll(`.Branding-content`)

    // Abrir o cerrar el contenido
    const handleProjectClick = (i) => {

        const content = brandingContent[i]
        const project = brandingProject[i]

        const isOpen = content.classList.contains('is-visible')

        // Cerrar proyecto antes de abrir
        brandingContent.forEach((item) => {
            item.classList.remove('is-visible')
        })

        brandingProject.forEach((item) => {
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
    brandingProject.forEach((project, i) => {
        project.addEventListener('click', () => handleClick(i))
    })

})()