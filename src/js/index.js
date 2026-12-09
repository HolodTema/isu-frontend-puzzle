(function() {
    const PUZZLE_WIDTH_LEN = 9;
    const PUZZLE_HEIGHT_LEN = 6;

    function generatePuzzleFrame() {
        console.log("Generate Puzzle Frame");
        const puzzleFrame = document.querySelector('.puzzle-frame-container__frame');
        const puzzleFrameRowTemplate = puzzleFrame.querySelector('.puzzle-frame-container__row--template');
        for (let rowIndex = 0; rowIndex < PUZZLE_HEIGHT_LEN; ++rowIndex) {
            const puzzleFrameRow = puzzleFrameRowTemplate.cloneNode(true);
            puzzleFrameRow.classList.remove('puzzle-frame-container__row--template');
            for (let child of puzzleFrameRow.children) {
                child.dataset.row = rowIndex.toString();
            }
            puzzleFrame.appendChild(puzzleFrameRow);
        }
    }

    function generatePuzzleParts() {
        const puzzlePartsContainer = document.querySelector('.puzzle-parts-container');
        const puzzlePartTemplate = puzzlePartsContainer.querySelector('.puzzle-part--template');

        for (let rowIndex = 0; rowIndex < PUZZLE_HEIGHT_LEN; ++rowIndex) {
            for (let columnIndex = 0; columnIndex < PUZZLE_WIDTH_LEN; ++columnIndex) {
                const puzzlePart = puzzlePartTemplate.cloneNode();
                puzzlePart.classList.remove('puzzle-part--template');
                puzzlePart.dataset.row = rowIndex.toString();
                puzzlePart.dataset.column = columnIndex.toString();
                const xBackgroundPosition = columnIndex * (-50);
                const yBackgroundPosition = rowIndex * (-50);
                puzzlePart.style.backgroundPosition = `${xBackgroundPosition}px ${yBackgroundPosition}px`;
                puzzlePartsContainer.appendChild(puzzlePart);
            }
        }
    }

    generatePuzzleFrame();
    generatePuzzleParts();
})();

