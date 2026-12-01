class Solution {
    /**
     * @param {number} n
     * @return {number}
     */
    climbStairs(steps) {
        const dp = Array(steps)
        for (let i = steps; i >=0; i--){
            if (i === steps | i === steps-1){
                dp[i] = 1
                continue
            }
            dp[i] = dp[i+1] + dp [i+2] 
        }
        return dp[0]
    }
}
