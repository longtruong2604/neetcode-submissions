class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(steps) {
        const dp = Array(steps)

        function helper (n){
            if (n === steps)
                {return 1}
            if (n > steps)
                {return 0}
            return helper(n+1) + helper(n+2)
            
        }
        return helper(0)
    }
}
