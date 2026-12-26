'use strict';

(() => {

    // Selección de contenidos
    const webProject = document.querySelectorAll(`.Web-project`)
    const webContent = document.querySelectorAll(`.Web-content`)

    // Abrir o cerrar el contenido
    const handleProjectClick = (i) => {

        const content = webContent[i]
        const project = webProject[i]

        const isOpen = content.classList.contains('is-visible')

        // Cerrar proyecto antes de abrir
        webContent.forEach((item) => {
            item.classList.remove('is-visible')
        })

        webProject.forEach((item) => {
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
    webProject.forEach((project, i) => {
        project.addEventListener('click', () => handleClick(i))
    })

})()