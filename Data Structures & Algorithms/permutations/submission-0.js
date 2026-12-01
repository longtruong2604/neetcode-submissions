class Solution {
    /**
     * @param {number[]} nums
     * @return {number[][]}
     */
    permute(nums) {
        return this.helper([],nums,[])
    }

    helper(nums,arr,res){
        if (!arr.length){
            res.push([...nums])
            return
        }
        for (let i=0;i<arr.length;i++){
            const newNums = [...nums, arr[i]];
            const newArr = [...arr.slice(0, i), ...arr.slice(i + 1)];
            this.helper(newNums, newArr, res);
        }
        return res
    }
}
