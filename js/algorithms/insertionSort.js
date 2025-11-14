import * as dom from '../dom.js';
import * as ui from '../ui.js';
import * as state from '../state.js';
import * as config from '../config.js';

export async function insertionSort() {
    const bars = dom.barContainer.children;
    const n = bars.length;
    if (n > 0) ui.setColor(bars[0], config.SORTED_COLOR);

    for (let i = 1; i < n; i++) {
        if (!state.getIsSorting()) return;
        let keyHeight = ui.getHeight(bars[i]);
        let j = i - 1;
        
        ui.setColor(bars[i], config.PIVOT_COLOR);
        await ui.sleep();

        while (j >= 0 && ui.getHeight(bars[j]) > keyHeight) {
            if (!state.getIsSorting()) return;
            
            ui.setColor(bars[j], config.COMPARE_COLOR);
            ui.setColor(bars[j + 1], config.SWAP_COLOR);
            await ui.sleep();
            
            bars[j + 1].style.height = bars[j].style.height; // Shift
            
            ui.setColor(bars[j + 1], config.DEFAULT_COLOR); // Reset shifted bar
            ui.setColor(bars[j], config.SORTED_COLOR); // Mark previous as sorted
            j = j - 1;
        }
        
        bars[j + 1].style.height = `${keyHeight}px`;
        ui.setColor(bars[j + 1], config.SORTED_COLOR);

        // Ensure all bars up to i are marked sorted
        for (let k = 0; k <= i; k++) {
            if (!bars[k].classList.contains(config.SORTED_COLOR)) {
                ui.setColor(bars[k], config.SORTED_COLOR);
            }
        }
    }
}