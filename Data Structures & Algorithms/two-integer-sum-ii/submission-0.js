class Solution {
    /**
     * @param {number[]} numbers
     * @param {number} target
     * @return {number[]}
     */
    twoSum(numbers, target) {
        let start = 1
        let end = numbers.length

        while (start <= end) {
            let sum = numbers[start-1] + numbers[end-1]
            if (sum === target)
                return [start,end]
            if (sum > target)
                end--
            else
                start++
        }
    }
}
