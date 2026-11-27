async function createBoxes() {

    let container = document.createElement("div");

    container.style.display = "flex";
    container.style.gap = "20px";

    let animations = [];

    for (let i = 1; i <= 3; i++) {

        let box = document.createElement("div");

        box.style.width = "200px";
        box.style.height = "150px";
        box.style.backgroundColor = "blue";

        container.appendChild(box);

        // Animation
        let animation = box.animate([
            { transform: 'translateX(0)' },
            { transform: 'translateX(10px)' },
            { transform: 'translateX(-10px)' },
            { transform: 'translateX(0)' }
        ], {
            duration: 500,
            iterations: 1
        });

        animations.push(animation.finished);

    }

    document.body.appendChild(container);

    await Promise.all(animations);

}

createBoxes();