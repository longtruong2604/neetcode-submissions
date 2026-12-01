// class Solution1 {
//     /**
//      * @param {number[]} digits
//      * @return {number[]}
//      */
//     plusOne(digits) {
//         return String((Number(digits.join(''))+1)).split('')
//     }
// }
class Solution {
    /**
     * @param {number[]} digits
     * @return {number[]}
     */
    plusOne(digits) {
        const digit = digits.at(-1)
        if (digits.length === 0) return [1]

        if (digit < 9){
            digits[digits.length - 1]+=1
            return digits
        }
        return [...this.plusOne(digits.slice(0,digits.length - 1)), 0]
    }
}
