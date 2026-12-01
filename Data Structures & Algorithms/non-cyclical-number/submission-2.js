class Solution {
    /**
     * @param {number} n
     * @return {boolean}
     */
    isHappy(n) {
        let number = n
        const seenSet = new Set()
        while (number !== 1 && !seenSet.has(number)){
            seenSet.add(number)
            let sum = 0
            for (const digit of String(number)){
                sum += Number(digit)**2
            }
            number = sum
        }
        return number === 1
    }
}
