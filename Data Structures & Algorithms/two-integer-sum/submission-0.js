class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number[]}
     */
    twoSum(nums, target) {
        for (let i = 0; i < nums.length; i++){
            const secondIndex = nums.indexOf(target - nums[i]) 
            if (secondIndex != -1 && secondIndex != i) return [i,secondIndex ]
            else continue
        }
    }
}
