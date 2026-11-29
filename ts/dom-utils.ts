/**
 * DOM utilities
 * -------------
 * A static class for DOM related utility functions.
 */
export class DOMUtils {    
    /*
    * QUERY SELECTORS
    */

    static qs(selector: string, root: HTMLElement = document.body) {
    return root.querySelector(selector);
    }

    static qsa(selector: string, root: HTMLElement = document.body) {
    return [...root.querySelectorAll(selector)];
    }


    /**
     * ELEMENT DISPLAY - VISIBILITY
     */

    static hideEl(element: HTMLElement) {
        if(!element) return;
        element.classList.add("hidden");
    }

    static showEl(element: HTMLElement) {
        if(!element) return;
        element.classList.remove("hidden");
    }

    static concealEl(element: HTMLElement) {
        if(!element) return;
        element.classList.add("concealed");
    }

    static revealEl(element: HTMLElement) {
        if(!element) return;
        element.classList.remove("concealed");
    }

    static enableInput(element: HTMLInputElement) {
        if(!element) return;
        element.disabled = false;
    }

    static disableInput(element: HTMLInputElement) {
        if(!element) return;
        element.disabled = true;
    }
}
