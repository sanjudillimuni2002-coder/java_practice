let box = document.createElement("div");

box.style.width = "200px";
box.style.height = "150px";
box.style.backgroundColor = "blue";
/*extra for smooth animation*/
box.style.transition = "transform 0.8s ease-in-out";

/*animation*/

box.addEventListener("click", function() {
    box.style.transform = "scale(1.5)";

    setTimeout(function() {
        box.style.transform = "scale(1)";
    }, 500);

});

document.body.appendChild(box);


