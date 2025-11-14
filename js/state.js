// js/state.js

let isSorting = false;
let currentTimeoutId = null;

export function getIsSorting() {
    return isSorting;
}

export function setIsSorting(value) {
    isSorting = value;
}

export function getCurrentTimeoutId() {
    return currentTimeoutId;
}

export function setCurrentTimeoutId(id) {
    if (currentTimeoutId) {
        clearTimeout(currentTimeoutId);
    }
    currentTimeoutId = id;
}

export function clearCurrentTimeout() {
    if (currentTimeoutId) {
        clearTimeout(currentTimeoutId);
    }
    currentTimeoutId = null;
}