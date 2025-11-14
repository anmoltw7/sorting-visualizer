// js/config.js

// Colors
export const DEFAULT_COLOR = 'bg-primary';
export const COMPARE_COLOR = 'bg-danger';
export const SWAP_COLOR = 'bg-success';
export const SORTED_COLOR = 'bg-purple-600';
export const PIVOT_COLOR = 'bg-accent';
export const HEAP_COLOR = 'bg-yellow-500';
export const ALL_COLORS = [DEFAULT_COLOR, COMPARE_COLOR, SWAP_COLOR, SORTED_COLOR, PIVOT_COLOR, HEAP_COLOR];

// Algorithm Information
export const ALGORITHM_INFO = {
    bubbleSort: {
        name: 'Bubble Sort',
        timeBest: 'O(n)',
        timeAvg: 'O(n²)',
        timeWorst: 'O(n²)',
        space: 'O(1)',
    },
    selectionSort: {
        name: 'Selection Sort',
        timeBest: 'O(n²)',
        timeAvg: 'O(n²)',
        timeWorst: 'O(n²)',
        space: 'O(1)',
    },
    insertionSort: {
        name: 'Insertion Sort',
        timeBest: 'O(n)',
        timeAvg: 'O(n²)',
        timeWorst: 'O(n²)',
        space: 'O(1)',
    },
    quickSort: {
        name: 'Quick Sort (Lomuto Partition)',
        timeBest: 'O(n log n)',
        timeAvg: 'O(n log n)',
        timeWorst: 'O(n²)',
        space: 'O(log n)',
    },
    mergeSort: {
        name: 'Merge Sort',
        timeBest: 'O(n log n)',
        timeAvg: 'O(n log n)',
        timeWorst: 'O(n log n)',
        space: 'O(n)',
    },
    heapSort: {
        name: 'Heap Sort',
        timeBest: 'O(n log n)',
        timeAvg: 'O(n log n)',
        timeWorst: 'O(n log n)',
        space: 'O(1)',
    }
};