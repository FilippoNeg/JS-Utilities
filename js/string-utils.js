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
    static capitalize(str) {
        var _a;
        if (!str)
            return str;
        return ((_a = str[0]) === null || _a === void 0 ? void 0 : _a.toUpperCase()) + str.slice(1);
    }
    /**
     *
     * @param str Input string
     * @returns The input string with the first letter of each word capitalized
     */
    static capitalizeAll(str) {
        if (!str)
            return str;
        return str.split(" ").map(w => StringUtils.capitalize(w)).join(" ");
    }
}
