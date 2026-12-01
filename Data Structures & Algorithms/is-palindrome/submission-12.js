class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isPalindrome(s) {
        let start = 0, end = s.length - 1
        const isAlpha = (c) => {
        return c.charCodeAt(0) <= 'z'.charCodeAt(0) && c.charCodeAt(0) >= 'a'.charCodeAt(0)  || c.charCodeAt(0) <= 'Z'.charCodeAt(0) && c.charCodeAt(0) >= 'A'.charCodeAt(0) || c.charCodeAt(0) <= '9'.charCodeAt(0) && c.charCodeAt(0) >= '0'.charCodeAt(0)
        }
        while (start < end){
            while (start < s.length && !isAlpha(s[start]))
                start++
            while (end >=0 && !isAlpha(s[end]))
                end--
            if (start >= end) return true
            if (s[start].toLowerCase() !== s[end].toLowerCase())
                return false
            end--
            start++

        }
        return true
    }

    
}
