let box = document.createElement("div");

box.style.width = "200px";
box.style.height = "150px";
box.style.backgroundColor = "blue";

document.body.appendChild(box);


box.addEventListener("click", function() {
    box.remove();       
});



