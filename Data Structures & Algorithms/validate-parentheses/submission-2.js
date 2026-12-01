class Solution {
    /**
     * @param {string} s
     * @return {boolean}
     */
    isValid(s) {
        const stack = []
        const leftBrackets = ['(','[','{']
        const rightBrackets = [')',']','}']

        for (let c of s){
            if (leftBrackets.includes(c))
                stack.unshift(c)
                
            else if (rightBrackets.includes(c) && stack.length > 0){
                const rightBracketIndex = leftBrackets.indexOf(stack[0])
                if (rightBrackets[rightBracketIndex] === c)
                stack.shift()
                else return false
            }
            else return false
        }
        return stack.length === 0
    }
}
