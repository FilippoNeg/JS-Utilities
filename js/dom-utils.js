/**
 * DOM utilities
 * -------------
 * A static class for DOM related utility functions.
 */
export class DOMUtils {
    /*
    * QUERY SELECTORS
    */
    static qs(selector, root = document.body) {
        return root.querySelector(selector);
    }
    static qsa(selector, root = document.body) {
        return [...root.querySelectorAll(selector)];
    }
    /**
     * ELEMENT DISPLAY - VISIBILITY
     */
    static hideEl(element) {
        if (!element)
            return;
        element.classList.add("hidden");
    }
    static showEl(element) {
        if (!element)
            return;
        element.classList.remove("hidden");
    }
    static concealEl(element) {
        if (!element)
            return;
        element.classList.add("concealed");
    }
    static revealEl(element) {
        if (!element)
            return;
        element.classList.remove("concealed");
    }
    static enableInput(element) {
        if (!element)
            return;
        element.disabled = false;
    }
    static disableInput(element) {
        if (!element)
            return;
        element.disabled = true;
    }
}
