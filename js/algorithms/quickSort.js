import * as dom from '../dom.js';
import * as ui from '../ui.js';
import * as state from '../state.js';
import * as config from '../config.js';

/**
 * Main Quick Sort function to be exported.
 */
export async function quickSort() {
    const bars = dom.barContainer.children;
    await quickSortRecursive(bars, 0, bars.length - 1);
    if (state.getIsSorting()) await ui.markSorted(); // Final sorted animation
}

/**
 * Recursive helper for Quick Sort.
 */
async function quickSortRecursive(bars, low, high) {
    if (!state.getIsSorting()) return;
    if (low < high) {
        let pi = await partition(bars, low, high);
        
        // Use Promise.allSettled to run both partitions concurrently
        await Promise.allSettled([
            quickSortRecursive(bars, low, pi - 1),
            quickSortRecursive(bars, pi + 1, high)
        ]);
    } else if (low === high) {
        // Base case: single element is sorted
        if (state.getIsSorting()) ui.setColor(bars[low], config.SORTED_COLOR);
    }
}

/**
 * Lomuto partition scheme.
 */
async function partition(bars, low, high) {
    if (!state.getIsSorting()) return low; // Return a valid index
    
    let pivotHeight = ui.getHeight(bars[high]);
    ui.setColor(bars[high], config.PIVOT_COLOR);
    let i = low - 1;

    for (let j = low; j < high; j++) {
        if (!state.getIsSorting()) return low;
        
        ui.setColor(bars[j], config.COMPARE_COLOR);
        await ui.sleep();

        if (ui.getHeight(bars[j]) < pivotHeight) {
            i++;
            ui.setColor(bars[i], config.SWAP_COLOR);
            ui.setColor(bars[j], config.SWAP_COLOR);
            await ui.sleep();
            ui.swap(bars[i], bars[j]);
            ui.setColor(bars[i], config.DEFAULT_COLOR);
        }
        ui.setColor(bars[j], config.DEFAULT_COLOR);
    }

    // Final swap for the pivot
    ui.setColor(bars[i + 1], config.SWAP_COLOR);
    ui.setColor(bars[high], config.SWAP_COLOR);
    await ui.sleep();
    
    ui.swap(bars[i + 1], bars[high]);
    
    ui.setColor(bars[high], config.DEFAULT_COLOR); // Reset old pivot pos
    if (state.getIsSorting()) ui.setColor(bars[i + 1], config.SORTED_COLOR); // Mark new pivot pos
    
    return i + 1;
}