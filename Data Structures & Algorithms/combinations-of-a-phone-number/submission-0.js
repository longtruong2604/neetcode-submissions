class Solution {
    /**
     * @param {string} digits
     * @return {string[]}
     */
    letterCombinations(digits) {
        const map = {
            1: "",
            2: "abc",
            3: "def",
            4: "ghi",
            5: "jkl",
            6: "mno",
            7: "pqrs",
            8: "tuv",
            9: "wxyz",
        }
        const res =[]

        if (!digits.length)
            return res

        function backtrack(i,str){
            if (i === digits.length){
                res.push(str)
                return
            }
            console.log(map[digits[i]])
            for (let c of map[digits[i]])
                backtrack(i+1,str+c)
        }

        backtrack(0,"")
        return res
    }
}
