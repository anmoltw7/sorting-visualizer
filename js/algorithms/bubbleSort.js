// js/algorithms/bubbleSort.js

import * as dom from '../dom.js';
import * as ui from '../ui.js';
import * as state from '../state.js';
import * as config from '../config.js';

export async function bubbleSort() {
    const bars = dom.barContainer.children;
    const n = bars.length;
    for (let i = 0; i < n - 1; i++) {
        for (let j = 0; j < n - i - 1; j++) {
            if (!state.getIsSorting()) return;
            
            const bar1 = bars[j];
            const bar2 = bars[j + 1];
            
            ui.setColor(bar1, config.COMPARE_COLOR);
            ui.setColor(bar2, config.COMPARE_COLOR);
            await ui.sleep();
            
            if (ui.getHeight(bar1) > ui.getHeight(bar2)) {
                ui.setColor(bar1, config.SWAP_COLOR);
                ui.setColor(bar2, config.SWAP_COLOR);
                await ui.sleep();
                ui.swap(bar1, bar2);
            }
            
            if (!bars[j].classList.contains(config.SORTED_COLOR)) ui.setColor(bar1, config.DEFAULT_COLOR);
            if (!bars[j + 1].classList.contains(config.SORTED_COLOR)) ui.setColor(bar2, config.DEFAULT_COLOR);
        }
        ui.setColor(bars[n - i - 1], config.SORTED_COLOR);
    }
    if (state.getIsSorting()) ui.setColor(bars[0], config.SORTED_COLOR);
}