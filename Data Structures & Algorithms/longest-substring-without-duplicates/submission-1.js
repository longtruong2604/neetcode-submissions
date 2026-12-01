class Solution {
    /**
     * @param {string} s
     * @return {number}
     */
    lengthOfLongestSubstring(s) {
        let start = 0, max = 0
        let set = new Set()
        for (let end = 0; end < s.length ; end++){
            while (set.has(s[end])){
                set.delete(s[start])
                start++
            }
            set.add(s[end])
            max = Math.max(max,end-start+1)
        }
        return max
    }
}
