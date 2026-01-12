let navView = document.querySelector('.nav-view')
 buttonOpenView = document.querySelector('.button-open-view')
 buttonCloseView = document.querySelector('.button-close-view')
 allsz = document.querySelector('.wraper-allsz')
 first1 = document.querySelector('.first1')
 goole = document.querySelector('.input-google')
 let power = document.querySelector('.power')
//  let wraper = document.querySelector('.deee')

function navViewp() {
    navView.addEventListener('click',()=>{
        navView.classList.add('active')
        buttonOpenView.style.display="none"
        buttonCloseView.style.display="flex"
        first1.style.display="flex"
        allsz.style.display="none"
        goole.style.display="none"
        }) 
}

function navViewC() {
    navView.addEventListener('click',()=>{
navView.classList.remove('active')
buttonOpenView.style.display="flex"
buttonCloseView.style.display="none"
first1.style.display="none"
allsz.style.display="flex"
goole.style.display="none"


})
}

power.addEventListener('click', ()=>{
    navView.classList.remove('active')
    first1.style.display="none"
    buttonCloseView.style.display="none"

})

const roboGpt = document.getElementById('robo_gpt')
const getGpt = document.querySelector('.chat-gpt')
roboGpt.addEventListener('click',()=>{
    getGpt.classList.add('active')
})

power.addEventListener('click',()=>{
    getGpt.classList.remove('active')
})


let cal = document.querySelector("#cal-app")
let gallery = document.querySelector(".all-gallery")
// let power = document.querySelector(".power")

cal.addEventListener("click",()=>{
  gallery.classList.add("active")
})


power.addEventListener("click",()=>{
    gallery.classList.remove("active")

})






