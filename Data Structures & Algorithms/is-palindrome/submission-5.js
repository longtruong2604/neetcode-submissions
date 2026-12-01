class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isAlpha(c){
        return c.charCodeAt(0) >= 65 && c.charCodeAt(0) <= 90 || c.charCodeAt(0) >= 97 && c.charCodeAt(0) <= 122 || c.charCodeAt(0)>=48 && c.charCodeAt(0)<=57
    }

    isPalindrome(s) {
        let leftP = 0, rightP = s.length-1
        while (leftP < rightP){
            while (leftP < s.length && !this.isAlpha(s[leftP])){
                leftP++
            }
            while (rightP >=0 && !this.isAlpha(s[rightP])){
                rightP--
            }
            console.log(leftP,rightP)
            if (leftP-rightP+1>s.length) return true
            if ( s[leftP].toLowerCase() !== s[rightP].toLowerCase())
                return false
            else {
                leftP++
                rightP--
            }
        }
        return true
    }
}
