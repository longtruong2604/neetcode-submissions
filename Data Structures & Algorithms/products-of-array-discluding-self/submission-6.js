class Solution {
    /**
     * @param {number[]} nums
     * @return {number[]}
     */
    productExceptSelf(nums) {
        let before = new Array(nums.length)
        let after = new Array(nums.length)

        for (let i = 0; i < nums.length ; i++){
            before[i] = (before[i-1] ?? 1) * (nums[i-1]??1)
        }
        for (let i = nums.length -1 ; i >=0 ; i--){
            after[i] = (after[i+1] ?? 1) * (nums[i+1]??1)
        }
        
        return before.map((item,index) => item*after[index])
    }
}
