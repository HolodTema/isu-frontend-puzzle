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

    generatePuzzleFrame();
})();

