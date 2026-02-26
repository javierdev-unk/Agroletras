class GridGenerator {
    constructor(size, words, directions) {
        // Support rectangular grids: size can be a number (square) or {rows, cols}
        if (typeof size === 'object' && size.rows && size.cols) {
            this.rows = size.rows;
            this.cols = size.cols;
        } else {
            this.rows = size;
            this.cols = size;
        }
        this.words = words.map(w => w.toUpperCase());
        this.directions = directions;
        this.grid = Array(this.rows).fill(null).map(() => Array(this.cols).fill(''));
        this.placedWords = [];
    }

    generate() {
        // Sort words by length descending to place longest words first (harder to fit)
        const sortedWords = [...this.words].sort((a, b) => b.length - a.length);
        const maxDim = Math.max(this.rows, this.cols);

        for (const word of sortedWords) {
            if (word.length > maxDim) {
                console.warn(`Word "${word}" skipped because it is longer than the grid dimensions (${this.rows}x${this.cols}).`);
                continue;
            }
            this.placeWord(word);
        }

        this.fillEmptySpaces();
        return {
            grid: this.grid,
            placedWords: this.placedWords
        };
    }

    placeWord(word) {
        let placed = false;
        let attempts = 0;
        const maxAttempts = 100;

        while (!placed && attempts < maxAttempts) {
            const direction = this.getRandomDirection();
            const startPos = this.getRandomStartPosition(word.length, direction);

            if (startPos && this.canPlaceWord(word, startPos, direction)) {
                this.insertWord(word, startPos, direction);
                this.placedWords.push({ word, ...startPos, direction });
                placed = true;
            }
            attempts++;
        }

        if (!placed) {
            console.warn(`Could not place word: ${word}`);
        }
    }

    getRandomDirection() {
        const dir = this.directions[Math.floor(Math.random() * this.directions.length)];
        const dirMap = {
            'horizontal': [0, 1],
            'vertical': [1, 0],
            'diagonal': [1, 1],
            'reverse': [0, -1],
            'diagonal-reverse': [-1, -1]
        };

        if (dir === 'reverse') return [0, -1];
        return dirMap[dir] || [0, 1];
    }

    getRandomStartPosition(length, [dRow, dCol]) {
        const rows = this.rows;
        const cols = this.cols;

        let minRow = 0, maxRow = rows - 1;
        let minCol = 0, maxCol = cols - 1;

        if (dRow === 1) maxRow = rows - length;
        if (dRow === -1) minRow = length - 1;

        if (dCol === 1) maxCol = cols - length;
        if (dCol === -1) minCol = length - 1;

        // Check if valid placement is possible
        if (minRow > maxRow || minCol > maxCol) return null;

        const row = Math.floor(Math.random() * (maxRow - minRow + 1)) + minRow;
        const col = Math.floor(Math.random() * (maxCol - minCol + 1)) + minCol;

        return { row, col };
    }

    canPlaceWord(word, { row, col }, [dRow, dCol]) {
        for (let i = 0; i < word.length; i++) {
            const r = row + (i * dRow);
            const c = col + (i * dCol);
            if (r < 0 || r >= this.rows || c < 0 || c >= this.cols) return false;
            const cell = this.grid[r][c];

            if (cell !== '' && cell !== word[i]) {
                return false;
            }
        }
        return true;
    }

    insertWord(word, { row, col }, [dRow, dCol]) {
        for (let i = 0; i < word.length; i++) {
            const r = row + (i * dRow);
            const c = col + (i * dCol);
            this.grid[r][c] = word[i];
        }
    }

    fillEmptySpaces() {
        const letters = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ';
        for (let r = 0; r < this.rows; r++) {
            for (let c = 0; c < this.cols; c++) {
                if (this.grid[r][c] === '') {
                    this.grid[r][c] = letters[Math.floor(Math.random() * letters.length)];
                }
            }
        }
    }
}
