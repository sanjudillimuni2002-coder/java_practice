let box = document.createElement("div");

box.style.width = "200px";
box.style.height = "150px";
box.style.backgroundColor = "blue";

/*color change on click*/
box.addEventListener("click", function() {
    box.style.backgroundColor = "red";
});


document.body.appendChild(box);


