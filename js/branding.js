'use strict'

// Selección de contenidos
const brandingProject = document.querySelectorAll(`.Branding-project`)
const brandingContent = document.querySelectorAll(`.Branding-content`)

// Abrir o cerrar el contenido
const handleProjectClick = (i) => {

    const content = brandingContent[i]

    const isOpen = content.classList.contains('is-visible')

    // Cerrar proyecto antes de abrir
    brandingContent.forEach((item) => {
        item.classList.remove('is-visible')
    })

    if (!isOpen) {

        content.classList.add('is-visible')
        // Desplaza al contenido abierto
        content.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
}
// Clic a cada proyecto
brandingProject.forEach((project, i) => {

    project.addEventListener('click', () => handleProjectClick(i))
})