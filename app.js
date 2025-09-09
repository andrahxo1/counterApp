let wrapper = document.getElementById("container")
let text = document.querySelector("span")
let button1 = document.getElementById("btn1")
let button2 = document.getElementById("btn2")
let button3 = document.getElementById("btn3")

let countValue = 0
function decreaseCount(){
    countValue--
    text.innerHTML=countValue
}
function increaseCount(){
    countValue++
    text.innerHTML = countValue
}
function reset(){
    countValue = 0
    text.innerHTML = countValue
}
button1.addEventListener("click", decreaseCount)
button2.addEventListener("click", increaseCount)
button3.addEventListener("click", reset)
