var sidenav = document.getElementById("sidenav")
var menu = document.getElementById("menu")
var cancel = document.getElementById("cancel")

menu.addEventListener("click",function(){
    sidenav.style.right = 0
})

cancel.addEventListener("click",function(){
    sidenav.style.right = "-50%"
})