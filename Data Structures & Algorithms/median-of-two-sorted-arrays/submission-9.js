class Solution {
    /**
     * @param {number[]} nums1
     * @param {number[]} nums2
     * @return {number}
     */
    findMedianSortedArrays(nums1, nums2) {
        if (nums2.length < nums1.length)
            [nums2, nums1] = [nums1, nums2]
        
        const len1 = nums1.length
        const len2 = nums2.length

        const leftHalfLen = Math.floor((len1 + len2) / 2)

        let leftPtr = -1, rightPtr = len1 - 1

        while (true){
            const midPtr = Math.floor((leftPtr + rightPtr) / 2)
            const nums2HalfLen = leftHalfLen - midPtr - 2
            const left1 = midPtr >= 0 ? nums1[midPtr] : Number.NEGATIVE_INFINITY
            const right1 = midPtr + 1 < len1 ? nums1[midPtr + 1] : Number.POSITIVE_INFINITY
            const left2 =  nums2HalfLen >= 0 ? nums2[nums2HalfLen] : Number.NEGATIVE_INFINITY
            const right2 = nums2HalfLen + 1 < len2 ? nums2[nums2HalfLen + 1] : Number.POSITIVE_INFINITY

            if (left1 <= right2 && left2 <= right1)
                {if ((len1 + len2)%2)
                    return Math.min(right1, right2)
                else 
                    return (Math.max(left1, left2) + Math.min(right1, right2)) / 2}
            else if (left1 > right2)
                {rightPtr = midPtr - 1}
            else
                {leftPtr = midPtr + 1}
        }
    }
}
