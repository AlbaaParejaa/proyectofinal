'use strict'

const brandingProject = document.querySelectorAll (`.Branding-project`)
const brandingContent = document.querySelectorAll (`.Branding-content`)

console.log (brandingProject)
console.log (brandingContent)

brandingProject.forEach ((_ , i) => {
    brandingProject[i].addEventListener (`click` , (e)=>{

        brandingContent.forEach((_,j)=>{
            brandingContent[j].classList.remove(`isVisible`)
        })
        brandingContent [i].classList.add (`isVisible`)
    })
})

