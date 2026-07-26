const container = document.getElementById("container");
const DEFAULT_SIZE = 16;
const MAX_SIZE = 100;

function createGrid(n){
   
    container.innerHTML = "";

    const size = 600 / n;

    for(let i = 0; i < n * n; i++){
        const square = document.createElement("div");
        square.className = "squares";
        square.style.width = `${size}px`;
        square.style.height = `${size}px`;
        square.addEventListener("mouseover", () => {
            square.style.backgroundColor = "lime";
        });
        container.appendChild(square);
    }
}

document.getElementById("gen").addEventListener("click", () => {
    const input = document.querySelector(".input");
    let n = parseInt(input.value);

    if(!n || n < 1){
        alert("Enter a valid number. Default 16x16 grid generated!");
        n = DEFAULT_SIZE;
    } else if(n > MAX_SIZE){
        alert(`Max is ${MAX_SIZE}. Generating a ${MAX_SIZE}x${MAX_SIZE} grid.`);
        n = MAX_SIZE;
    }

    createGrid(n);
    input.value = "";
});

document.getElementById("reset").addEventListener("click", () => {
    createGrid(DEFAULT_SIZE);
});


//createGrid(DEFAULT_SIZE);