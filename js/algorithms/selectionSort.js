import * as dom from '../dom.js';
import * as ui from '../ui.js';
import * as state from '../state.js';
import * as config from '../config.js';

export async function selectionSort() {
    const bars = dom.barContainer.children;
    const n = bars.length;
    for (let i = 0; i < n - 1; i++) {
        if (!state.getIsSorting()) return;
        let minIdx = i;
        ui.setColor(bars[i], config.PIVOT_COLOR);
        for (let j = i + 1; j < n; j++) {
            if (!state.getIsSorting()) return;
            ui.setColor(bars[j], config.COMPARE_COLOR);
            await ui.sleep();
            
            if (ui.getHeight(bars[j]) < ui.getHeight(bars[minIdx])) {
                if (minIdx !== i) ui.setColor(bars[minIdx], config.DEFAULT_COLOR);
                minIdx = j;
                ui.setColor(bars[minIdx], config.SWAP_COLOR);
            } else {
                ui.setColor(bars[j], config.DEFAULT_COLOR);
            }
        }
        
        if (minIdx !== i) {
            ui.setColor(bars[i], config.SWAP_COLOR);
            ui.setColor(bars[minIdx], config.SWAP_COLOR);
            await ui.sleep();
            ui.swap(bars[i], bars[minIdx]);
        }
        
        ui.setColor(bars[minIdx], config.DEFAULT_COLOR);
        ui.setColor(bars[i], config.SORTED_COLOR);
    }
    if (state.getIsSorting()) ui.setColor(bars[n - 1], config.SORTED_COLOR);
}