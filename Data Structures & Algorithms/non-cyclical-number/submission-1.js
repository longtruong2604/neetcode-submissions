class Solution {
    /**
     * @param {number} n
     * @return {boolean}
     */
    isHappy(n) {
        let number = n
        const seenMap = new Map()
        while (number !== 1 && !seenMap.get(number)){
            seenMap.set(number, true)
            let sum = 0
            for (const digit of String(number)){
                sum += digit**2
            }
            number = sum
        }
        return number === 1 || !seenMap.get(number)
    }
}
