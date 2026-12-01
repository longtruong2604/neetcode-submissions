class Solution {
    /**
     * @param {string} s1
     * @param {string} s2
     * @return {boolean}
     */
    checkInclusion(s1, s2) {
        let targetMap = new Map(), currentMap = new Map()
        let start = 0
        let matches = 0 

        // Initialize targetMap with the frequency of each character in s1
        for (let char of s1) {
            targetMap.set(char, (targetMap.get(char) ?? 0) + 1)
        }

        // Process each character in s2 with a sliding window
        for (let end = 0; end < s2.length; end++) {
            // Add the current character to currentMap
            currentMap.set(s2[end], (currentMap.get(s2[end]) ?? 0) + 1)

            // Check if we need to start sliding the window
            if (end - start + 1 > s1.length) {
                // If the character at `start` was previously matching, reduce the match count
                if (targetMap.get(s2[start]) === currentMap.get(s2[start])) {
                    matches--
                }
                // Remove the `start` character from currentMap
                currentMap.set(s2[start], currentMap.get(s2[start]) - 1)
                if (currentMap.get(s2[start]) === 0) {
                    currentMap.delete(s2[start])
                }
                start++
            }

            // Update matches count if the character frequencies match between currentMap and targetMap
            if (currentMap.get(s2[end]) === targetMap.get(s2[end])) {
                matches++
            }

            // If matches is equal to the size of targetMap, we found a permutation
            if (matches === targetMap.size) {
                return true
            }
        }

        return false
    }
}
