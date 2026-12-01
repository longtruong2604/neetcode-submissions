class Solution {
    /**
     * @param {number[]} digits
     * @return {number[]}
     */
    plusOne(digits) {
        const carries = new Array(digits.length+1).fill(1,digits.length)
        return this.helper (digits,carries)
    }

    helper(digits,carries){
        const index = carries.indexOf(1)
        console.log(index)
        if (index === 0)
            return carries
        if (index === -1)
            return digits

        digits[index-1] += carries[index]
        if (digits[index-1]===10) {
            digits[index-1]=0
            carries[index-1] = 1
        }
        carries[index] = 0
        console.log(digits)
        console.log(carries)
        return this.helper(digits,carries)
    }
}
