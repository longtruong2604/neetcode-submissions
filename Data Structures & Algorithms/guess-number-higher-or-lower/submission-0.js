/**
 * Forward declaration of guess API.
 * @param {number} num   your guess
 * @return 	     -1 if num is higher than the picked number
 *			      1 if num is lower than the picked number
 *               otherwise return 0
 * function guess(num) {}
 */

class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    guessNumber(n) {
        let low = 1, high = n, evaluation = 0, mid
        do {
            mid = Math.floor((low+high)/2)
            evaluation = guess(mid)
            console.log(evaluation)
            if (evaluation === 1){
                low = mid + 1
            }

            if (evaluation === -1){
                high = mid
            }       
        } while (evaluation !== 0)

        return mid
    }
}
