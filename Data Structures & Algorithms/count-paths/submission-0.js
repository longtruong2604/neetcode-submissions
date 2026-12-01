class Solution {
    /**
     * @param {number} m
     * @param {number} n
     * @return {number}
     */
    uniquePaths(height, width) {

        if (!height | !width)
            return 0

        function helper(m,n){
            if (m===height | n === width)
                return 1
            return helper(m,n+1) + helper(m+1,n)
        }
        return helper(1,1)
    }

}
