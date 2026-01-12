let openPhone = document.querySelector('#phone-img')
 iiii = document.querySelector('.phone-call-sim-card')
  power = document.querySelector('.power')

openPhone.addEventListener('click', function(){
  iiii.classList.add('phone-imgCall')
})

power.addEventListener('click', function(){
  iiii.classList.remove('phone-imgCall')
})
// power.addEventListener('click', function(){
//   sonny.classList.remove('blue')
// })