class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    encode(strs) {
        let res = ''
        for (let item of strs)
        res += `${item.length}#${item}`
        return res
    }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    decode(str) {
        let res = []
        let i = 0
        while (i<str.length){
            let j = i
            while (str[j] !== '#'){
                j++
            }
            let length = parseInt(str.slice(i,j),10)
            i = j + 1
            j = i + length
            res.push(str.slice(i,j))
            i = j
        }
        return res
    }
}
