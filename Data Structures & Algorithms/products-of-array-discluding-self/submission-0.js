class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        const before = [1]
        const after = [1]
        for (let i = 1; i < nums.length ; i++) 
            before.push(before[i-1]*nums[i-1])

        for (let i = nums.length-2; i >=0 ; i--) 
            after.unshift(after[0]*nums[i+1])

        const res = []
        for (let i = 0; i < nums.length; i++){
            res.push(before[i]*after[i])
        }
        return res
    }
}
