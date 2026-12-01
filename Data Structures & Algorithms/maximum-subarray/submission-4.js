class Solution {
    /**
     * @param {number[]} nums
     * @return {number}
     */
    maxSubArray(nums) {
        if (nums.length === 1) return nums[0]
        // const prefixSumArr = [...nums]
        let max = -Infinity
        for (let i = 0; i < nums.length;i++){
            const arr = Array(nums.length).fill(-Infinity)
            console.log(nums)
            for (let j = i; j < arr.length;j++){
                console.log(j-1,arr[j-1])
                arr[j] = nums[j] + (j===i?0:arr[j-1])
            }
            console.log(arr)
            max = Math.max(max,...arr)
        }
        return max
    }
}
