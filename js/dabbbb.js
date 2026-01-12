let dark = document.querySelector('.darkMode')
let input = document.querySelector('.input-cal')
let sonny = document.querySelector('.sonny')
  power = document.querySelector('.power')

dark.addEventListener('click', function(){
  sonny.classList.add('blue')
})

input.addEventListener('click', function(){
  sonny.classList.remove('blue')
})
power.addEventListener('click', function(){
  sonny.classList.remove('blue')
})
