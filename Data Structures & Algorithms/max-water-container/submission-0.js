class Solution {
    /**
     * @param {number[]} heights
     * @return {number}
     */
    maxArea(heights) {
        let res = 0
        let start = 0, end = heights.length -1
        while (start < end){
            res = Math.max(res, Math.min(heights[start],heights[end])*(end-start))
            if (heights[start] <= heights[end]){
                start++
            }
            else 
                end--
        }
        return res
    }
}
