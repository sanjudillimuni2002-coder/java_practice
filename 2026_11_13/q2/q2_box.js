let box = document.createElement("div");

box.style.width = "120px";
box.style.height = "150px";
box.style.backgroundColor = "red";

document.body.appendChild(box);

box.onclick = function() {
    box.remove();
};

box.addEventListener("click", function() {
    box.remove();       
});

/*div.style.cssText = "
      width: 120px; 
      height: 150px; 
      background-color: red;";*/