class Solution {
    /**
     * @param {string[]} strs
     * @return {string[][]}
     */
    groupAnagrams(strs) {
        const map = {}
        for (let str of strs){
            const arr = new Array(26).fill(0)
            for (let i of str){
                arr[i.charCodeAt(0) - 'a'.charCodeAt(0)]++
            }
            let key = arr.join("#")
            if (!map[key])
                map[key] = []
            map[key].push(str)
        }
        const res = []
        for (let [key,value] of Object.entries(map)){
            res.push(value)
        }
        return res
    }
}
