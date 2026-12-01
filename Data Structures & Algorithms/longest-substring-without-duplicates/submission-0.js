class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let start = 0;
        let max = 0;
        let charSet = new Set();

        for (let end = 0; end < s.length; end++) {
            while (charSet.has(s[end])) {
                charSet.delete(s[start]);
                start++;
            }
            charSet.add(s[end]);
            max = Math.max(max, end - start + 1);
        }
        return max;
    }
}
