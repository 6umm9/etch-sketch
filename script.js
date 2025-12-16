const container = document.querySelector('#container');
const resizeBtn = document.querySelector('#resize-btn');

function createGrid(size) {
    // Clear existing grid
    container.innerHTML = '';

    // Calculate new square size based on container width (960px)
    // We use flex-basis or explicit width/height
    const squareSize = 960 / size;

    const totalSquares = size * size;

    for (let i = 0; i < totalSquares; i++) {
        const gridItem = document.createElement('div');
        gridItem.classList.add('grid-item');

        // items must have width/height set dynamically
        gridItem.style.width = `${squareSize}px`;
        gridItem.style.height = `${squareSize}px`;

        gridItem.addEventListener('mouseover', (e) => {
            e.target.style.backgroundColor = 'black';
        });

        container.appendChild(gridItem);
    }
}

resizeBtn.addEventListener('click', () => {
    let newSize = Number(prompt("Enter new grid size (max 100):"));

    if (newSize > 0 && newSize <= 100) {
        createGrid(newSize);
    } else {
        alert("Please enter a valid number between 1 and 100.");
    }
});

// Initialize with default 16x16
createGrid(16);
