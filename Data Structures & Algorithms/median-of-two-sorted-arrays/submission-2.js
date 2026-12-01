class Solution {
    /**
     * @param {number[]} nums1
     * @param {number[]} nums2
     * @return {number}
     */
    findMedianSortedArrays(nums1, nums2) {
        const arr = nums1.concat(nums2)
        arr.sort((a,b) => a-b)
        const len = arr.length
        if (len % 2){
            return arr[Math.floor(len/2)]
        }
        return (arr[len/2] + arr[len/2-1])/2
    }
}
