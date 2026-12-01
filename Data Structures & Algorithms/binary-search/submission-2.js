class Solution {
    /**
     * @param {number[]} nums
     * @param {number} target
     * @return {number}
     */
    search(nums, target) {
        let pivotIndex = Math.floor(nums.length/2)
        let lhs = 0, rhs = nums.length-1
        while (lhs <= rhs){
            console.log(lhs,rhs)
            if (nums[pivotIndex] === target) return pivotIndex
            if (nums[pivotIndex] < target){
                lhs = pivotIndex + 1
            }
            else if (nums[pivotIndex] > target){
                rhs = pivotIndex - 1
            }
            pivotIndex = Math.floor((rhs+lhs)/2)
        }
        return -1
    }
}
