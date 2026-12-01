class Solution {
    /**
     * @param {number} x
     * @param {number} n
     * @return {number}
     */
    myPow(x, n) {
        if (n===0) return 1
        if (n<=0) return 1/this.helper(x,-n)
        else return this.helper(x,n)
    }

    helper(x,n){
        if (n===1)
            return x
        return x*this.helper(x,n-1)
    }
}
