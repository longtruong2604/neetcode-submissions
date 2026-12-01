class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permute(nums) {
        const res = []
        if (nums.length === 1)
            return [[nums[0]]]
        
        const [first,...rest] = nums
        const perms = this.permute(rest)
        for (let perm of perms){
            for (let index = 0; index <= perm.length; index++){
                res.push([...perm.slice(0,index),first,...perm.slice(index)])
            }
        }
        return res
    }
}
