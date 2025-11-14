import * as dom from '../dom.js';
import * as ui from '../ui.js';
import * as state from '../state.js';
import * as config from '../config.js';

/**
 * Main Merge Sort function to be exported.
 */
export async function mergeSort() {
    const bars = dom.barContainer.children;
    await mergeSortRecursive(bars, 0, bars.length - 1);
    if (state.getIsSorting()) await ui.markSorted(); // Final sorted animation
}

/**
 * Recursive helper for Merge Sort.
 */
async function mergeSortRecursive(bars, low, high) {
    if (!state.getIsSorting()) return;
    if (low < high) {
        const mid = Math.floor((low + high) / 2);
        await mergeSortRecursive(bars, low, mid);
        await mergeSortRecursive(bars, mid + 1, high);
        await merge(bars, low, mid, high);
    } else if (low === high) {
        // Base case: single element is sorted (visual only)
        if (state.getIsSorting()) ui.setColor(bars[low], config.SORTED_COLOR);
    }
}

/**
 * Merge function for Merge Sort.
 */
async function merge(bars, low, mid, high) {
    if (!state.getIsSorting()) return;
    
    const n1 = mid - low + 1;
    const n2 = high - mid;
    let leftHeights = [];
    let rightHeights = [];

    // Create temp arrays
    for (let i = 0; i < n1; i++) {
        if (!state.getIsSorting()) return;
        ui.setColor(bars[low + i], config.COMPARE_COLOR);
        leftHeights.push(ui.getHeight(bars[low + i]));
    }
    for (let j = 0; j < n2; j++) {
        if (!state.getIsSorting()) return;
        ui.setColor(bars[mid + 1 + j], config.COMPARE_COLOR);
        rightHeights.push(ui.getHeight(bars[mid + 1 + j]));
    }
    await ui.sleep();

    // Merge the temp arrays back into bars[low...high]
    let i = 0, j = 0, k = low;
    while (i < n1 && j < n2) {
        if (!state.getIsSorting()) return;
        
        ui.setColor(bars[k], config.SWAP_COLOR); // Bar being written to
        await ui.sleep();
        
        if (leftHeights[i] <= rightHeights[j]) {
            bars[k].style.height = `${leftHeights[i]}px`;
            i++;
        } else {
            bars[k].style.height = `${rightHeights[j]}px`;
            j++;
        }
        ui.setColor(bars[k], config.DEFAULT_COLOR); // Reset bar color
        k++;
    }

    // Copy remaining elements of leftHeights[]
    while (i < n1) {
        if (!state.getIsSorting()) return;
        ui.setColor(bars[k], config.SWAP_COLOR);
        await ui.sleep();
        bars[k].style.height = `${leftHeights[i]}px`;
        ui.setColor(bars[k], config.DEFAULT_COLOR);
        i++; k++;
    }

    // Copy remaining elements of rightHeights[]
    while (j < n2) {
        if (!state.getIsSorting()) return;
        ui.setColor(bars[k], config.SWAP_COLOR);
        await ui.sleep();
        bars[k].style.height = `${rightHeights[j]}px`;
        ui.setColor(bars[k], config.DEFAULT_COLOR);
        j++; k++;
    }

    // Mark the merged section as sorted
    for (let m = low; m <= high; m++) {
        if (!state.getIsSorting()) return;
        ui.setColor(bars[m], config.SORTED_COLOR);
    }
    await ui.sleep();

    // Reset colors if not the final merge
    if (high - low + 1 !== bars.length) {
        for (let m = low; m <= high; m++) {
            if (!state.getIsSorting()) return;
            ui.setColor(bars[m], config.DEFAULT_COLOR);
        }
    }
}