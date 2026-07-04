let start = document.getElementById("start")
let pause = document.getElementById("pause")
let restart = document.getElementById("restart")
let count = document.getElementById("count")
let taymer
let number = 0

start.addEventListener("click",()=>{
    clearInterval(taymer)
    taymer = setInterval( ()=>{
        number++
        count.textContent = number

    },1000 )
})

pause.addEventListener("click",()=>{
    clearInterval(taymer)
})
restart.addEventListener("click",()=>{
    clearInterval(taymer)
    number = 0
    count.textContent = number
})