function makebox(){
    let box = document.createElement("div");
    box.style.width = "200px";
    box.style.height = "150px";
    box.style.backgroundColor = "blue";
    document.body.appendChild(box);
    
}


function makebox(width, height, color) {

    let box = document.createElement("div");

    box.style.width = width + "px";
    box.style.height = height + "px";
    box.style.backgroundColor = color;

    document.body.appendChild(box);
    return box;

}

function makebox(width, height, color, count) {
    for (let i = 0; i < count; i++) {
        let box = document.createElement("div");
        box.style.width = width + "px";
        box.style.height = height + "px";
        box.style.backgroundColor = color;
        document.body.appendChild(box);
        box.push(box);
    }
} 

/*box.style.position = "absolute";
box.style.top = 100 + "px";
box.style.left = 100 + "px";*/

