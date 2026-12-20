/**
 * 
 * @param ms The duration of the delay in milliseconds.
 * @returns A promise that is resolved after the provided milliseconds.
 */
export function delay(ms: number) {
    return new Promise(resolve => setTimeout(resolve, ms));
}


/**
 * Debouncing ensures that a function is only called after a specified delay has passed since the last time it was invoked.
 * 
 * @param fn The callback to be eventually executed.
 * @param delay The time after which the callback is executed if no other calls to this function are made, in milliseconds.
 * @returns 
 */
// export function debounce<This, Args extends unknown[]>(
//     fn: (this: This, ...args: Args) => void,
//     delayMs: number,
// ): ((this: This, ...args: Args) => void) & { cancel: () => void } {
//     let timeout: ReturnType<typeof setTimeout> | undefined;

//     const debounced = function (this: This, ...args: Args): void {
//         clearTimeout(timeout);

//         timeout = setTimeout(() => {
//             // The arrow function keeps `this` from the enclosing regular function.
//             fn.apply(this, args);
//         }, delayMs);
//     };

//     debounced.cancel = function (): void {
//         clearTimeout(timeout);
//         timeout = undefined;
//     };

//     return debounced;
// }