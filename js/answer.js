let answer = document.querySelector('.gpt-answer')
let btnGpt = document.querySelector('.fa-align-left')
let OBJECT_CLOSE = document.querySelector('.fa-ellipsis-v')

btnGpt.addEventListener('click',()=>{

    answer.classList.add('data')
})

OBJECT_CLOSE.addEventListener('click',()=>{
    answer.classList.remove('data')
})