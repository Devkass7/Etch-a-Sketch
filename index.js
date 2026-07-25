
const container = document.getElementById("container");

document.getElementById("gen").addEventListener("click",() => {
    const userNumber = document.querySelector(".input").value
    const namb = parseInt(userNumber)
    if(!namb){
        alert("Enter a valid number")
    }else{
         for(let i = 0; i < namb; i++){
    const divs = document.createElement("div");
    divs.className = "squares";
    divs.addEventListener("mouseover",() =>{
        divs.style.backgroundColor = "lime"
    })
    container.appendChild(divs)
}
    }
    
   
})








