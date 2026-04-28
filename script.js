const wow = document.querySelector('#container')
const element = document.createElement('div')
const yeesh = document.createElement('div')
element.textContent = 'Wow'
yeesh.textContent = 'yeah'
wow.append(element,yeesh)
document.body.append(wow)
