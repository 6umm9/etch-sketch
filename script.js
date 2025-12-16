const container = document.querySelector('#container');

function createGrid() {
    // 16 * 16 = 256 squares
    const totalSquares = 16 * 16;

    for (let i = 0; i < totalSquares; i++) {
        const gridItem = document.createElement('div');
        gridItem.classList.add('grid-item');

        gridItem.addEventListener('mouseover', (e) => {
            e.target.style.backgroundColor = 'black';
        });

        container.appendChild(gridItem);
    }
}

createGrid();
