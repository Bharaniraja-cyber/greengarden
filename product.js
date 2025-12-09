var sidenav = document.getElementById("sidenav")
var menu = document.getElementById("menu")
var cancel = document.getElementById("cancel")

menu.addEventListener("click",function(){
    sidenav.style.right = 0
})

cancel.addEventListener("click",function(){
    sidenav.style.right = "-50%"
})

//search

var product = document.getElementById("product_container")
var productlist = product.querySelectorAll("div")

var search = document.getElementById("search")

search.addEventListener("keyup",function(){
    var enteredValue = event.target.value.toUpperCase()


    for(i=0;i<productlist.length;i=i+1){
 
        var productname = productlist[i].querySelector("h1").textContent

        if(productname.toUpperCase().indexOf(enteredValue)<0){
            productlist[i].style.display = "none"
        }

        else{
            productlist[i].style.display = "block"
        }
    }
})