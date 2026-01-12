let mini = document.querySelector('.open-my-seting')
let myInfo = document.querySelector('.mini-infos-gpt')
let closeGpt = document.querySelector('.return')

mini.addEventListener('click',()=>{
myInfo.classList.add('toggle')


})

closeGpt.addEventListener('click',()=>{
    myInfo.classList.remove('toggle')
})