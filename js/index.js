

const brandingProject = document.querySelectorAll (`.Branding-project`)
const brandingContent = document.querySelector (`.Branding-content`)

console.log (brandingProject)
console.log (brandingContent)

brandingProject.forEach ((_ , i) => {
    brandingProject[i].addEventListener (`click` , (e)=>{
        brandingContent.classList.toggle (`isVisible`)
    })
})

