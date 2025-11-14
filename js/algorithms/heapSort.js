import * as dom from '../dom.js';
import * as ui from '../ui.js';
import * as state from '../state.js';
import * as config from '../config.js';

/**
 * Main Heap Sort function to be exported.
 */
export async function heapSort() {
    const bars = dom.barContainer.children;
    const n = bars.length;

    // Build max heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        if (!state.getIsSorting()) return;
        await heapify(bars, n, i);
    }

    // One by one extract an element from heap
    for (let i = n - 1; i > 0; i--) {
        if (!state.getIsSorting()) return;
        
        // Move current root to end
        ui.setColor(bars[0], config.SWAP_COLOR);
        ui.setColor(bars[i], config.SWAP_COLOR);
        await ui.sleep();
        
        ui.swap(bars[0], bars[i]);
        ui.setColor(bars[i], config.SORTED_COLOR); // Mark as sorted

        // call max heapify on the reduced heap
        await heapify(bars, i, 0);
    }
    
    if (state.getIsSorting()) ui.setColor(bars[0], config.SORTED_COLOR); // Mark last element
}

/**
 * Helper function to heapify a subtree rooted at index i.
 * n is size of heap
 */
async function heapify(bars, n, i) {
    if (!state.getIsSorting()) return;
    
    let largest = i; // Initialize largest as root
    let l = 2 * i + 1; // left = 2*i + 1
    let r = 2 * i + 2; // right = 2*i + 2

    // If left child is larger than root
    if (l < n) {
        ui.setColor(bars[largest], config.HEAP_COLOR);
        ui.setColor(bars[l], config.COMPARE_COLOR);
        await ui.sleep();
        
        if (ui.getHeight(bars[l]) > ui.getHeight(bars[largest])) {
            ui.setColor(bars[largest], config.DEFAULT_COLOR);
            largest = l;
            ui.setColor(bars[largest], config.HEAP_COLOR);
        }
        ui.setColor(bars[l], config.DEFAULT_COLOR);
    }

    // If right child is larger than largest so far
    if (r < n) {
        ui.setColor(bars[largest], config.HEAP_COLOR);
        ui.setColor(bars[r], config.COMPARE_COLOR);
        await ui.sleep();
        
        if (ui.getHeight(bars[r]) > ui.getHeight(bars[largest])) {
            ui.setColor(bars[largest], config.DEFAULT_COLOR);
            largest = r;
            ui.setColor(bars[largest], config.HEAP_COLOR);
        }
        ui.setColor(bars[r], config.DEFAULT_COLOR);
    }

    // If largest is not root
    if (largest !== i) {
        ui.setColor(bars[i], config.SWAP_COLOR);
        ui.setColor(bars[largest], config.SWAP_COLOR);
        await ui.sleep();
        
        ui.swap(bars[i], bars[largest]);
        
        ui.setColor(bars[i], config.DEFAULT_COLOR);
        ui.setColor(bars[largest], config.DEFAULT_COLOR);

        // Recursively heapify the affected sub-tree
        await heapify(bars, n, largest);
    } else {
        // Reset root color if no swap
        ui.setColor(bars[i], config.DEFAULT_COLOR);
    }
}