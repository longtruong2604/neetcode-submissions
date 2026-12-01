class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        const originalMap = new Map()
        for (let c of s1){
            originalMap.set(c, (originalMap.get(c) ?? 0) + 1);
        }

        let copiedMap = new Map()

        if (s2.length < s1.length)
            return false
        let matches = 0
        let start = 0
        for (let end = 0; end< s2.length; end++){
            const endChar = s2[end]

            copiedMap.set(endChar,(copiedMap.get(endChar) ?? 0) + 1)
            if (copiedMap.get(endChar) === originalMap.get(endChar))
                matches++
            
            if (end - start + 1 === s1.length){
                if (matches === originalMap.size) return true;

                const startChar = s2[start];

                if (copiedMap.get(startChar) === originalMap.get(startChar))
                    matches--
                copiedMap.set(startChar,copiedMap.get(startChar) - 1)
                start++
            }

        }
        return false
    }
}
