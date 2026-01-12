let getUsers = document.getElementById('users')
let closeAppRight = document.querySelector('.power')
  getUsers.addEventListener('click', openContact)

function openContact(){  
    const ceratApp =`
    <div class="appUsers active">
        <div class="navUsers">
           <p class="myUsers">contact</p>
           <div class="myUsersLeft">
             <i class="fa fa-search  ssss"aria-hidden="true"></i>
             
                             
           </div>
           <ul class="ulUsers">
             <li class="phoneUsers">phone</li>
             <li class="phoneUsers2">users</li>
             <div id="activeAuhter">&#X205D;</div>
             </ul> 
             <div class="contentContact"></div>
        </div>
    </div>      
    `
    getUsers.insertAdjacentHTML("afterEnd",ceratApp)
    let appUsers = document.querySelector('.appUsers')
    closeAppRight.addEventListener('click',function(){
    appUsers.classList.remove('active')
    })
    console.log(appUsers)
     
}
