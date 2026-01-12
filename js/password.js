let printf = document.querySelectorAll('.btns-printf')
let src = document.getElementById('screen-pass')

for (prnt of printf) {
    prnt.addEventListener('click', (e)=>{
       btn= e.target.innerText
       src.value+=btn
    })

    
}
function clear(){
    src.value=src.value.substr(0,src.value.length-1)  
  } 

  //regisclaude8  @   gmail.com

  //let regexmail= /^[A-Z0-9_-]+\@{1}+[A-Za-z0-9]+\.{1}[a-z]{2,6}+$/
// le script pour dynamiser le mot de passe
let regexpas = /^[0-9]+$/
let valide = document.querySelector('.btn-valide')
let paraError = document.querySelector('.error')
let pass = document.querySelector('.phone-password')
valide.addEventListener('click',()=>{
    if(regexpas.test(src.value)==true){
    pass.classList.add('active')
    }else{
       setTimeout(() => {
         paraError.innerText="mot de passe invalide ou vide"
            src.value=""
       }, 2000)
    }
})

//href="login.php?='$id'"
// le script pour l'affichage des  differentes pages 


let imports= document.querySelectorAll(".container-pictures")
let cdnIcones = document.querySelectorAll(".cdn-icones")

   const navActivePicture = function(picturesActive){
    imports.forEach((mp)=>{
      mp.classList.remove("active")
    })

    cdnIcones.forEach((cdn)=>{
      cdn.classList.remove("active")
    })

    imports[picturesActive].classList.add("active")
    cdnIcones[picturesActive].classList.add("active")
   }

   cdnIcones.forEach((cdn,i)=>{
    cdn.addEventListener("click",()=>{
      navActivePicture(i)
      })
   })

// le javascript pour le pop-up



