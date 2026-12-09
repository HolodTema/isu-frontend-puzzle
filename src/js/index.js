(function () {
    const PUZZLE_WIDTH_LEN = 9;
    const PUZZLE_HEIGHT_LEN = 6;

    // сколько пикселей разницы по осям x и y между куском пазла и ячейкой пазла
    // будет достаточно, чтобы установить пазл на место
    const PUZZLE_DONE_TOLERANCE_PIXELS = 20;

    window.dragState = null;

    window.gameState = {
        puzzlePartsLeft: PUZZLE_HEIGHT_LEN * PUZZLE_WIDTH_LEN
    };

    function generatePuzzleFrame() {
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
        puzzleFrameRowTemplate.remove();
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
                puzzlePart.addEventListener('pointerdown', onPointerDown);
                puzzlePartsContainer.appendChild(puzzlePart);
            }
        }
    }

    function placePuzzlePartsRandomly() {
        const puzzlePartsContainer = document.querySelector('.puzzle-parts-container');
        const containerWidth = puzzlePartsContainer.clientWidth;
        const containerHeight = puzzlePartsContainer.clientHeight;
        const children = puzzlePartsContainer.querySelectorAll('.puzzle-part:not(.puzzle-part--template)');
        for (let puzzlePart of children) {
            puzzlePart.style.left = `${Math.floor(Math.random() * (containerWidth - 50))}px`;
            puzzlePart.style.top = `${Math.floor(Math.random() * (containerHeight - 50))}px`;
        }
    }

    function onPointerDown(event) {
        if (event.pointerType === 'mouse' && event.button !== 0) {
            return;
        }
        if (dragState) {
            return;
        }
        event.preventDefault();

        const puzzlePart = event.currentTarget;
        if (puzzlePart.classList.contains('puzzle-part--done')) {
            // пазл уже установлен на место, его уже нельзя перемещать
            return;
        }

        window.dragState = {
            puzzlePart: puzzlePart,
            pointerId: event.pointerId,
            startX: event.clientX,
            startY: event.clientY,
            puzzlePartLeft: parseFloat(puzzlePart.style.left) || 0,
            puzzlePartTop: parseFloat(puzzlePart.style.top) || 0,
        };

        puzzlePart.classList.add('puzzle-part--dragging');

        if (puzzlePart.setPointerCapture) {
            puzzlePart.setPointerCapture(event.pointerId);
        }
    }

    function onPointerMove(event) {
        if (!dragState || event.pointerId !== dragState.pointerId) {
            return;
        }

        const dx = event.clientX - dragState.startX;
        const dy = event.clientY - dragState.startY;

        dragState.puzzlePart.style.left = `${dragState.puzzlePartLeft + dx}px`;
        dragState.puzzlePart.style.top = `${dragState.puzzlePartTop + dy}px`;
    }

    function onPointerUp(event) {
        if (!dragState || event.pointerId !== dragState.pointerId) return;

        dragState.puzzlePart.classList.remove('puzzle-part--dragging');
        checkIfPuzzlePartDone(dragState.puzzlePart);
        window.dragState = null;
    }

    function checkIfPuzzlePartDone(puzzlePart) {
        const puzzleFrameCell = document.querySelector(
            `.puzzle-frame-container__cell[data-row="${puzzlePart.dataset.row}"][data-column="${puzzlePart.dataset.column}"]`
        );
        if (!puzzleFrameCell) return;

        const puzzlePartRect = puzzlePart.getBoundingClientRect();
        const frameCellRect = puzzleFrameCell.getBoundingClientRect();

        const dx = Math.abs(puzzlePartRect.left - frameCellRect.left);
        const dy = Math.abs(puzzlePartRect.top - frameCellRect.top);
        console.log(dx, dy);
        if (dx < PUZZLE_DONE_TOLERANCE_PIXELS && dy < PUZZLE_DONE_TOLERANCE_PIXELS) {
            puzzlePart.style.left = `${frameCellRect.left}px`;
            puzzlePart.style.top = `${frameCellRect.top}px`;
            puzzlePart.classList.add('puzzle-part--done');
            gameState.puzzlePartsLeft--;
            checkWholePuzzleDone();

        }
    }

    function checkWholePuzzleDone() {
        if (gameState.puzzlePartsLeft === 0) {
            const victoryCaption = document.querySelector('.puzzle-frame-container__puzzle-done-caption');
            victoryCaption.classList.add('puzzle-frame-container__puzzle-done-caption--visible');
        }
    }

    document.addEventListener('pointermove', onPointerMove);
    document.addEventListener('pointerup', onPointerUp);
    document.addEventListener('pointercancel', onPointerUp);

    generatePuzzleFrame();
    generatePuzzleParts();
    placePuzzlePartsRandomly();
})();

