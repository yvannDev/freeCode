const screen = document.getElementById('screen')
const btnsCal= document.querySelectorAll('.btns-cal')   
for(item of btnsCal){
   item.addEventListener('click', (e)=>{
    btnText= e.target.innerText
    if(btnText=="*"){
        btnText='*'
    }
    if(btnText=="^"){
        btnText=''
    }

    if(btnText=="/"){
        btnText='/'
    }
    if(btnText=="AC"){
        btnText=''
    }
    if(btnText=="CE"){
        btnText=''
    }
    if(btnText=="="){
        btnText=''
    }
    if(btnText=="cos"){
        btnText=''
    }
    if(btnText=="sin"){
        btnText=''
    }
    if(btnText=="tan"){
        btnText=''
    }
    if(btnText=="log"){
        btnText=''
    }
    if(btnText=="pi"){
        btnText=''
    }
    if(btnText=="x!"){
        btnText=''
    }
    if(btnText=="~"){
        btnText=''
    }
    if(btnText=="e"){
        btnText=''
    }
    screen.value+=btnText
   }) 
}

function sin() {
    screen.value=Math.sin(screen.value)
    
}
function cos() {
    screen.value=Math.cos(screen.value)
    
}
function sqrt() {
    screen.value=Math.sqrt(screen.value,2)
    
}
function tan() {
    screen.value=Math.tan(screen.value)
    
}
function pow() {
    screen.value=Math.pow(screen.value,2) 
    
}
function log() {
    screen.value=Math.log(screen.value,2) 
    
}
function pi() {
    screen.value=3.14159265359 
    
}
function e() {
    screen.value=2.71828182846 
    
}

function fact(){
 let i, num, f

 f=1
 num=screen.value
 for( i =1; i<=num;i++){
 f=f*i
 }
 i=i-1

 screen.value=f
}


function backch(){
  screen.value=screen.value.substr(0,screen.value.length-1)  
}
