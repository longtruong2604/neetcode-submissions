class Solution {
    /**
     * @param {string} S
     * @return {number[]}
     */
    partitionLabels(S) {
        const map = {};
        for (const [index, value] of [...S].entries()) {
            if (!map[value]) {
                map[value] = [];
            }
            map[value].push(index);
        }

        console.log(map)
        
        const res = []

        for (const [key,value] of Object.entries(map)){
            const subArray = res[res.length-1]
            if (!res.length || value[0] > subArray[subArray.length-1]){
                res.push(value)
                console.log(res)
                }
            else if (value[value.length - 1] > subArray[subArray.length-1]) {
                console.log(value)
                res[res.length-1].push(value[value.length-1])
            }
        }
        return res.map(item=> item[item.length-1] - item[0] + 1)
    }
}
