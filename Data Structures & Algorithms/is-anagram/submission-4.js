class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if (s.length != t.length)
            return false
        let map = new Map()
        for (let i of s){
            if (!map.has(i)) map.set(i,0)
            map.set(i,map.get(i)+1)
        }

        for (let i of t){
            if (!map.has(i)) return false
            map.set(i,map.get(i)-1)
            if (map.get(i)===0) map.delete(i)
        }
        return map.size === 0
    }
}
