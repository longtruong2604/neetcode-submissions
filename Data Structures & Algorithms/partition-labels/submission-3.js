class Solution {
    /**
     * @param {string} S
     * @return {number[]}
     */
    partitionLabels(S) {
        const map = {};
        for (const [index, value] of [...S].entries()) {
            map[value] = index;
        }

        console.log(map)

        const res = []

        let pointer = 0, size = 0, end = 0
        while (pointer < S.length){
            end = Math.max(end, map[S[pointer]])
            if (pointer == end){
                res.push(size+1)
                size = 0
                }
            else size++
            pointer++
        }
        return res
    }
}
