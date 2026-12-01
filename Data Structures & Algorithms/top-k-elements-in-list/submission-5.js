class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        const map = new Map()
        for (let i=0; i< nums.length ; i++){
            if (!map.has(nums[i]))
                map.set(nums[i],0)
            map.set(nums[i],map.get(nums[i])+1)
        }
        const twoDArray = [...new Array(nums.length)].map(item => new Array())
        map.forEach((value,key) => {
            console.log(value,key)
            twoDArray[value-1].push(key)})
            console.log(twoDArray)
        const res = [] 
        for (let i = twoDArray.length-1; i >=0 && res.length < k; i--){
            console.log(i,res.length)
            if (twoDArray[i].length > 0)
                {res.push(...twoDArray[i])
                console.log(res)}
        }
        return res
    }
}
