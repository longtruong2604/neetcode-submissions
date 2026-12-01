class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */

    helper(str) {
        if (str.length === 1) return true;
        if (str.length === 2) return str[0] === str.slice(-1);
        return str[0] === str.slice(-1) && helper(str.slice(1,-1));
    }

    isAnagram(s, t) {
       if (s.length !== t.length) return false
       const map = new Map()
       for (let i=0 ; i <s.length ; i++){
            if (!map.has(s[i]))
                map.set(s[i],0)
            if (!map.has(t[i]))
                map.set(t[i],0)
            map.set(s[i], map.get(s[i])+1)

            map.set(t[i], map.get(t[i])-1)
            if (map.get(t[i]) === 0)
                map.delete(t[i])
            if (map.get(s[i]) === 0)
                map.delete(s[i])
       } 
       return map.size === 0
    }
}
