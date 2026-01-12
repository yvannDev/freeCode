let date = document.querySelector('.all-times-allDays')
let open = document.getElementById('btn-dd')
let close = document.querySelector('.power')
// let closeCal = document.querySelector('.homPageView')

open.addEventListener("click", function(){
    date.style.display ="flex"
    date.style.transition="7s"
})    
  
close.addEventListener("click", function(){
    date .style.display ="none"
    // closeCal.style.display="none"

})


