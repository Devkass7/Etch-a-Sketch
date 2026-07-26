
const container = document.getElementById("container");

let namb = 0

function creatediv(namb){
     if(!namb){
        alert("Enter a valid number. Default grid generated!")
        namb = 256;
        for(let i = 0; i < namb; i++){
    const divs = document.createElement("div");
    divs.className = "squares";
    divs.addEventListener("mouseover",() =>{
        divs.style.backgroundColor = "lime"
    })
    container.appendChild(divs)
}}else{
         for(let i = 0; i < namb; i++){
    const divs = document.createElement("div");
    divs.className = "squares";
    divs.addEventListener("mouseover",() =>{
        divs.style.backgroundColor = "lime"
    })
    container.appendChild(divs)
}
    }
    
   
}


document.getElementById("gen").addEventListener("click",() => {
    const userNumber = document.querySelector(".input").value
    namb = parseInt(userNumber)

    creatediv(namb)
   

   
    }
    )

    const divs = document.createElement("div");
     const userNumber = document.querySelector(".input").value

    document.getElementById("reset").addEventListener("click",() => {
        window.location.reload();
        creatediv(256)
        
})








