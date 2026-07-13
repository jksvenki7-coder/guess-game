const boxes = [
    document.getElementById("box1"),
    document.getElementById("box2"),
    document.getElementById("box3")
];

function startGame(){

    // Disable button while animation runs
    const btn = document.querySelector("button");
    btn.disabled = true;
    btn.innerText = "Shuffling...";

    // Reset boxes
    boxes.forEach(box=>{
        box.innerHTML = "📦";
        box.classList.remove("shuffle");
    });

    // Start animation
    setTimeout(()=>{
        boxes.forEach(box=>{
            box.classList.add("shuffle");
        });
    },100);

    // Stop animation
    setTimeout(()=>{
        boxes.forEach(box=>{
            box.classList.remove("shuffle");
        });

        btn.disabled = false;
        btn.innerText = "START GAME";
    },1200);
}

// Demo only: show which box was clicked
boxes.forEach((box,index)=>{
    box.addEventListener("click",function(){

        alert("You selected Box " + (index + 1));

    });
});
