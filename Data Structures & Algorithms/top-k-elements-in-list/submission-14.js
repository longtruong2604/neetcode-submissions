class Solution {
    /**
     * @param {number[]} nums
     * @param {number} k
     * @return {number[]}
     */
    topKFrequent(nums, k) {
        let map = {}

        for (let i of nums)
            map[i] = (map[i] ?? 0) + 1

        let newMap = {}

        for (let [key,value] of Object.entries(map)){
            newMap[value] = newMap[value]?.concat([key]) ?? [key]
        }
        
        const res = []
        console.log(newMap)
        console.log(map)
        for (let i = nums.length ; i >= 0 && k > 0 ; i--){
            if (newMap[i]){
                res.push(...newMap[i])
                k -= newMap[i].length
            }
        }
        return res
    }
}
