// js/ui.js

import * as dom from './dom.js';
import * as config from './config.js';
import * as state from './state.js';

/**
 * Sets the color of a single bar.
 */
export function setColor(bar, color) {
    if (bar) {
        bar.classList.remove(...config.ALL_COLORS);
        bar.classList.add(color);
    }
}

/**
 * Swaps the heights of two bar elements.
 */
export function swap(el1, el2) {
    const tempHeight = el1.style.height;
    el1.style.height = el2.style.height;
    el2.style.height = tempHeight;
}

/**
 * Gets the height (integer value) of a bar.
 */
export function getHeight(bar) {
    return parseInt(bar.style.height);
}

/**
 * Awaits for a duration based on the speed slider.
 */
export function sleep() {
    const speed = parseInt(dom.speedSlider.value);
    const delay = Math.max(1, 501 - speed);
    return new Promise(resolve => {
        const id = setTimeout(resolve, delay);
        state.setCurrentTimeoutId(id);
    });
}

/**
 * Disables all controls during sorting.
 */
export function disableControls() {
    state.setIsSorting(true);
    dom.sizeSlider.disabled = true;
    dom.generateButton.disabled = true;
    dom.sortButtons.forEach(btn => {
        btn.disabled = true;
        btn.classList.add('opacity-50', 'cursor-not-allowed');
    });
    dom.stopButton.disabled = false;
    dom.stopButton.classList.remove('opacity-50', 'cursor-not-allowed');
    dom.sortingMessage.classList.remove('hidden');
}

/**
 * Enables all controls after sorting.
 */
export function enableControls() {
    state.setIsSorting(false);
    dom.sizeSlider.disabled = false;
    dom.generateButton.disabled = false;
    dom.sortButtons.forEach(btn => {
        btn.disabled = false;
        btn.classList.remove('opacity-50', 'cursor-not-allowed');
    });
    dom.stopButton.disabled = true;
    dom.stopButton.classList.add('opacity-50', 'cursor-not-allowed');
    dom.sortingMessage.classList.add('hidden');
}

/**
 * Stops the currently running sort.
 */
export function stopSort() {
    state.setIsSorting(false);
    state.clearCurrentTimeout();
    enableControls();
    dom.sortingMessage.classList.add('hidden');
    
    // Reset bar colors to default
    const bars = dom.barContainer.children;
    for (let i = 0; i < bars.length; i++) {
        setColor(bars[i], config.DEFAULT_COLOR);
        bars[i].classList.remove('fully-sorted');
    }
}

/**
 * Generates a new array of bars and renders them.
 */
export function generateArray() {
    stopSort(); // Stop any active sort
    
    dom.barContainer.innerHTML = ''; // Clear old bars
    const size = parseInt(dom.sizeSlider.value);
    dom.sizeValue.textContent = size;
    
    const containerHeight = dom.barContainer.clientHeight - 8; // Padding adjustment
    const minHeight = 10;
    const maxHeight = containerHeight - 20;

    const totalGapWidth = (size - 1) * 2; // Assuming 2px gap
    const barWidth = (dom.barContainer.clientWidth - totalGapWidth) / size;
    const maxBarWidth = 25;
    const effectiveBarWidth = Math.min(barWidth, maxBarWidth);
    
    for (let i = 0; i < size; i++) {
        const value = Math.floor(Math.random() * (maxHeight - minHeight + 1)) + minHeight;
        const bar = document.createElement('div');
        bar.classList.add('bar', config.DEFAULT_COLOR);
        bar.style.height = `${value}px`;
        bar.style.width = `${effectiveBarWidth}px`;
        dom.barContainer.appendChild(bar);
    }
}

/**
 * Updates the Algorithm Info Panel.
 */
export function updateInfoPanel(algoName) {
    const info = config.ALGORITHM_INFO[algoName];
    if (!info) return;

    dom.infoName.textContent = info.name;
    dom.infoSpace.textContent = info.space;
    dom.infoTimeBest.textContent = info.timeBest;
    dom.infoTimeAvg.textContent = info.timeAvg;
    dom.infoTimeWorst.textContent = info.timeWorst;

    dom.infoPlaceholder.classList.add('hidden');
    dom.infoDetails.classList.remove('hidden');
}

/**
 * Marks the entire array as sorted (e.g., all purple) with a final animation.
 */
export async function markSorted() {
    const bars = dom.barContainer.children;
    for (let i = 0; i < bars.length; i++) {
        if (!state.getIsSorting()) return; // Allow reset
        setColor(bars[i], config.SORTED_COLOR);
        bars[i].classList.add('fully-sorted');
        await new Promise(resolve => setTimeout(resolve, 10));
    }
    
    // Clean up animation class
    setTimeout(() => {
        if (state.getIsSorting()) return;
        for (let i = 0; i < bars.length; i++) {
            bars[i].classList.remove('fully-sorted');
        }
    }, 1000);
}