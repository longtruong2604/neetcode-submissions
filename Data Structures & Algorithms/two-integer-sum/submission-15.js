class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        for (let firstIndex in nums){
            let secondIndex = nums.indexOf(target - nums[firstIndex])
            if (secondIndex != -1 && secondIndex != firstIndex)
                return [+firstIndex,secondIndex]
        }
    }
}
