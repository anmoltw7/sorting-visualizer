// js/main.js

import * as dom from './dom.js';
import * as ui from './ui.js';
import * as state from './state.js';
import * as config from './config.js';

// Import all sorting functions
import { bubbleSort } from './algorithms/bubbleSort.js';
import { selectionSort } from './algorithms/selectionSort.js';
import { insertionSort } from './algorithms/insertionSort.js';
import { quickSort } from './algorithms/quickSort.js';
import { mergeSort } from './algorithms/mergeSort.js';
import { heapSort } from './algorithms/heapSort.js';

// Map algorithm keys to their functions
const ALGO_FUNCTIONS = {
    bubbleSort,
    selectionSort,
    insertionSort,
    quickSort,
    mergeSort,
    heapSort
};

// --- Event Listeners ---

// Sliders
dom.sizeSlider.addEventListener('input', ui.generateArray);
dom.speedSlider.addEventListener('input', () => {
    dom.speedValue.textContent = `${501 - parseInt(dom.speedSlider.value)}ms`;
});

// Control buttons
dom.generateButton.addEventListener('click', ui.generateArray);
dom.stopButton.addEventListener('click', ui.stopSort);

// Sorting buttons
dom.sortButtons.forEach(button => {
    button.addEventListener('click', async () => {
        if (state.getIsSorting()) return;

        const algoKey = button.dataset.algo;
        const sortFunction = ALGO_FUNCTIONS[algoKey];
        if (!sortFunction) {
            console.error('Algorithm not found:', algoKey);
            return;
        }

        ui.updateInfoPanel(algoKey);

        // Reset all bars to default color
        const currentBars = dom.barContainer.children;
        for (let i = 0; i < currentBars.length; i++) {
            ui.setColor(currentBars[i], config.DEFAULT_COLOR);
            currentBars[i].classList.remove('fully-sorted');
        }

        ui.disableControls();
        await sortFunction();
        
        if (state.getIsSorting()) { // Only mark if not cancelled
            await ui.markSorted();
        }
        if (state.getIsSorting()) { // Check again after markSorted
            ui.enableControls();
        }
    });
});

// --- Initial Setup ---
function initialize() {
    dom.currentYear.textContent = new Date().getFullYear();
    dom.speedValue.textContent = `${501 - parseInt(dom.speedSlider.value)}ms`;
    dom.stopButton.disabled = true;
    dom.stopButton.classList.add('opacity-50', 'cursor-not-allowed');
    ui.generateArray();
}

// Run setup on load
initialize();