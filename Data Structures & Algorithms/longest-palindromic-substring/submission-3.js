class Solution {
    /**
     * @param {string} s
     * @return {string}
     */
    longestPalindrome(s) {
        let res = s[0]
        for (let i=0 ; i<s.length;i++ ) {
            let l =i,r = i;
            //odd case
            while (l >=0 && r < s.length && s[l] === s[r]){
                res = r-l+1 > res.length ? s.slice(l, r+1): res
                l--;
                r++
            }
            l =i,r = i+1;
            while (l >=0 && r < s.length && s[l] === s[r]){
                res = r-l+1 > res.length ? s.slice(l, r+1): res
                l--;
                r++
            }
        }
        return res
    }
}
