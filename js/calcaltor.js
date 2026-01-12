let imgss = document.querySelector('.calcaltor')
close = document.querySelector('.power')
let homPageView = document.querySelector('.homPageView')

imgss.addEventListener('click', function(){
    homPageView.classList.add('full')
})

close.addEventListener('click', function(){
  homPageView.classList.remove('full')
})
