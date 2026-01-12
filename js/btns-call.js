let btnC = document.querySelectorAll('.btns-call')
let screenC = document.getElementById('screenNumber')

for (me of btnC) {
    me.addEventListener('click', (e)=>{
       btno= e.target.innerText
       screenC.value+=btno
    })

    
}
function clear(){
    screenC.value=screenC.value.substr(0,screenC.value.length-1)  
  }
