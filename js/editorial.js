'use strict';

(() => {

    // Selección de contenidos
    const editorialProject = document.querySelectorAll(`.Editorial-project`)
    const editorialContent = document.querySelectorAll(`.Editorial-content`)

    // Abrir o cerrar el contenido
    const handleProjectClick = (i) => {

        const content = editorialContent[i]
        const project = editorialProject[i]

        const isOpen = content.classList.contains('is-visible')

        // Cerrar proyecto antes de abrir
        editorialContent.forEach((item) => {
            item.classList.remove('is-visible')
        })

        editorialProject.forEach((item) => {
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
    editorialProject.forEach((project, i) => {
        project.addEventListener('click', () => handleClick(i))
    })

})()