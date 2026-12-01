class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        const firstString = s.split('')
        const secondString = t.split('')
        firstString.sort()
        secondString.sort()
        return firstString.toString() === secondString.toString()
    }
}
