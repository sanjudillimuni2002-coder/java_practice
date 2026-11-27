const wrap = document.createElement('div');

wrap.style.cssText = `
    width: 100vw;
    height: 100vh;
    position: absolute;
    left: 0;
    top: 0;
`;

const pages = [];
const boxes = [];

// Create Boxes
for (let i = 0; i < 3; i++) {

    const box = document.createElement('div');

    box.style.cssText = `
        width: 50px;
        height: 50px;
        background-color: red;
        top: 50px;
        left: ${50 + i * 60}px;
        position: absolute;
        z-index: 10;
        cursor: pointer;
    `;

    boxes.push(box);

    box.addEventListener('click', async () => {

        // Hide all pages
        pages.forEach(page => {
            page.style.display = 'none';
        });

        // Show selected page
        pages[i].style.display = 'block';

        // Reset all boxes
        boxes.forEach(b => {
            b.style.backgroundColor = 'red';
        });

        // Selected box green
        box.style.backgroundColor = 'green';

        // Scale Animation
        await box.animate([
            { transform: 'scale(1)' },
            { transform: 'scale(1.5)' },
            { transform: 'scale(1)' }
        ], {
            duration: 500,
            iterations: 1
        }).finished;

        // Translate Animation
        await box.animate([
            { transform: 'translateX(0)' },
            { transform: 'translateX(10px)' },
            { transform: 'translateX(-10px)' },
            { transform: 'translateX(0)' }
        ], {
            duration: 500,
            iterations: 1
        }).finished;

    });

    wrap.appendChild(box);
}


// Create Pages
for (let i = 0; i < 3; i++) {

    const page = document.createElement('section');

    page.style.cssText = `
        width: 100vw;
        height: 100vh;
        background-color: #999;
        top: 0;
        left: 0;
        position: absolute;
        display: none;
    `;

    page.textContent = `Page ${i + 1}`;

    pages.push(page);

    wrap.appendChild(page);
}

// Show first page
pages[0].style.display = 'block';

document.body.appendChild(wrap);