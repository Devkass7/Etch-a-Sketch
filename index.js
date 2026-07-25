
const container = document.getElementById("container");

for(let i = 0; i < 256; i++){
    const divs = document.createElement("div");
    divs.className = "squares";
    divs.addEventListener("mouseover",() =>{
        divs.style.backgroundColor = "green"
    })
    container.appendChild(divs)
}





