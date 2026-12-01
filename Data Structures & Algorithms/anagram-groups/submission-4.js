class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = new Map();
        
        for (let i = 0; i < strs.length; i++) {
            const count = new Array(26).fill(0);
            
            for (let j = 0; j < strs[i].length; j++) {
                const charIndex = strs[i][j].charCodeAt(0) - 'a'.charCodeAt(0);
                count[charIndex] += 1;
            }
            
            const key = count.join('#'); // create a unique string key based on character counts
            
            if (!map.has(key)) {
                map.set(key, []);
            }
            
            map.get(key).push(strs[i]);
        }
        
        return Array.from(map.values());
    }
}
