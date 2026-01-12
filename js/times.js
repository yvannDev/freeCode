let hrs = document.getElementById('hrs')
let mins = document.getElementById('mins')
setInterval(() => {
    let curentDate = new Date()

    hrs.innerHTML = (curentDate.getHours()<10?"0":"")+curentDate.getHours()
    mins.innerHTML = (curentDate.getMinutes()<10?"0":"")+curentDate.getMinutes()       
},1000);
