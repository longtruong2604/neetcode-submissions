/**
 * const { MinPriorityQueue } = require('@datastructures-js/priority-queue');
 */


class Solution {
    /**
     * @param {number[]} hand
     * @param {number} groupSize
     * @return {boolean}
     */
    isNStraightHand(hand, groupSize) {
        const count = {};
        for (const n of hand) {
            count[n] = (count[n] || 0) + 1;
        }

        const minHeap = new MinPriorityQueue()
        for (const key in count){
            minHeap.enqueue(Number(key))
        }
        while (!minHeap.isEmpty()){
            const least = minHeap.front()
            for (let i = least; i < least+groupSize;i++){
                if ( !(i in count) || count[i] === 0) return false
                count[i]--;
                if (count[i] === 0 ){
                    if (i !== minHeap.front()) {
                        return false;
                    }
                    minHeap.dequeue()
                }
            }
        }
        return true
    }
}
