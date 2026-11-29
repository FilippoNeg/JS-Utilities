/**
 * String utilities
 * -------------
 * A static class for String related utility functions.
 */
export class StringUtils {

    /**
     * 
     * @param str Input string
     * @returns The input string with the first letter capitalized
     */
    static capitalize(str: string) {
        if(!str) return str;
        return str[0]?.toUpperCase() + str.slice(1);
    }

    /**
     * 
     * @param str Input string
     * @returns The input string with the first letter of each word capitalized
     */
    static capitalizeAll(str: string) {
        if(!str) return str;
        return str.split(" ").map(w => StringUtils.capitalize(w)).join(" ");
    }
}