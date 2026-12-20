/**
 *
 * @param ms The duration of the delay in milliseconds.
 * @returns A promise that is resolved after the provided milliseconds.
 */
export function delay(ms) {
    return new Promise(resolve => setTimeout(resolve, ms));
}


/**
 * Debouncing ensures that a callback is only called after a specified delay has passed since the last time it was invoked.
 *
 * @param callback The callback to be eventually executed.
 * @param delayMs The time after which the callback is executed if no other calls to this function are made, in milliseconds.
 * @returns The debounced function that can be repeatedly called.
 * 
 * EXAMPLE USAGE
 * -------------
 * const debouncedCallback = debounce(myCallback, myDelay);
 * document.addEventListener("click", () => debouncedCallback(myArgs));
 */
export function debounce(callback, delayMs) {
    let timeoutId;

    // Create a function that accepts any number of parameters and collects them as an array.
    function debounced(...args) {
        
        // Clear the timeout of the previous call.
        clearTimeout(timeoutId);

        // Start a new timeout with the provided delay.
        timeoutId = setTimeout(() => {
            
            // After the timeout expires execute the callback.
            // The apply() method invokes the callback with a given "this" retrieved from the calling context
            // and passes it all the arguments provided to the debounced function.
            callback.apply(this, args);
        }, delayMs);
    }

    // Set a cancel method on the returned function to abort a pending execution if needed.
    debounced.cancel = () => {
        clearTimeout(timeoutId);
        timeoutId = null;
    };

    return debounced;
}
