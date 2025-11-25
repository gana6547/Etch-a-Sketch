const container=document.querySelector("#container");
const btn=document.querySelector("#btn");

function randomColor(){
    const r=Math.floor(Math.random() * 256);
    const g=Math.floor(Math.random() * 256);
    const b=Math.floor(Math.random() * 256);
    return `rgb(${r},${g},${b})`
}

btn.addEventListener("click",()=>{
    let n=  Number(prompt("How manygrids you want?"));
    if(n >= 100 || n <= 1 ){
       alert("please enter a number between 1 to 100");
       return
    }

    container.innerHTML="";
    for (let i = 0; i < n*n; i++) { 
        const div=document.createElement("div");
        div.classList.add("grid-item");
        div.style.backgroundColor=randomColor()
        container.appendChild(div)
    }
})


