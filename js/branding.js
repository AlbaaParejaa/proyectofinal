'use strict'

const brandingProject = document.querySelectorAll(`.Branding-project`)
const brandingContent = document.querySelectorAll(`.Branding-content`)

const handleProjectClick = (i) => {

    const content = brandingContent[i]

    const isOpen = content.classList.contains('is-visible')

    brandingContent.forEach((item) => {
        item.classList.remove('is-visible')
    })

    if (!isOpen) {

        content.classList.add('is-visible')

        content.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
}

brandingProject.forEach((project, i) => {

    project.addEventListener('click', () => handleProjectClick(i))
})