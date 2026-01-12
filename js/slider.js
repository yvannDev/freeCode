const slides = document.querySelectorAll('.slide')
const buttons = document.querySelectorAll('.buttons .btnns')


    buttons.forEach((button, index)=>{
        button.addEventListener('click', ()=>{
            slides.forEach(slide=>slide.classList.remove('active'))
    
            buttons.forEach(btn=>btn.classList.remove('active'))
                slides[index].classList.add('active')
                button.classList.add('active')
        })
    }) 
