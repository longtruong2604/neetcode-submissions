class Solution {
    /**
     * @param {number[]} height
     * @return {number}
     */
    trap(heights) {
        let left = 0, maxLeft = heights[left]
        let right = heights.length -1, maxRight = heights[right]
        let res = 0
        while (left < right){
            let value
            if (maxLeft < maxRight){
                value = maxLeft - heights[left]
                left++
                maxLeft = Math.max(maxLeft,heights[left])
            } else {
                value = maxRight - heights[right]
                right--
                maxRight = Math.max(maxRight,heights[right])
            }
            res += value > 0 ? value : 0
        }
        return res
    }
}
