class Solution {
    public int trap(int[] height) {
        int left = 0, maxLeft = height[left];
        int right = height.length-1, maxRight = height[right];
        int res = 0;
        while (left < right){
            int value;
            if (maxLeft < maxRight){
                value = maxLeft - height[++left];
                maxLeft = Math.max(height[left],maxLeft);
            } else {
                value = maxRight - height[--right];
                maxRight = Math.max(height[right],maxRight);
            }
            System.out.println(value);
            res += value < 0 ? 0 : value;
        }
    return res;
    }
}
