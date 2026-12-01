/**
 * const { MinPriorityQueue } = require('@datastructures-js/priority-queue');
 */

class Solution {
    /**
     * @param {number[][]} intervals
     * @param {number[]} queries
     * @return {number[]}
     */
    minInterval(intervals, queries) {
        const map = []
        const res = new Array(queries.length).fill(-1)
        queries.map((query,index)=>map.push([query,index]))
        map.sort((a,b)=>a[0]-b[0]);
        intervals.sort((a,b)=>a[0]-b[0])
        // console.log(intervals)
        const minHeap = new MinPriorityQueue(entry=>entry[0]);
        for (let [query,idx] of map){
            for (let [start,end] of intervals){
                if (start > query)
                    break
                else {
                    minHeap.enqueue([end-start+1,end])
                    // console.log(minHeap)
                }
            }
            while (minHeap.front() && minHeap.front()[1] < query){
                minHeap.dequeue()
            }
            res[idx] = minHeap.front() ? minHeap.front()[0] : -1
        }
        return res
    }
}
