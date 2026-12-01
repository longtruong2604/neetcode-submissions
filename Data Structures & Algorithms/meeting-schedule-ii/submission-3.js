/**
 * Definition of Interval:
 * class Interval {
 *   constructor(start, end) {
 *     this.start = start;
 *     this.end = end;
 *   }
 * }
 */

class Solution {
    /**
     * @param {Interval[]} intervals
     * @returns {number}
     */
    minMeetingRooms(intervals) {
        // [1,20][30,40][35,50][55,60]
        const len = intervals.length

        if (len <= 1) return len

        const start = intervals.map(i => i.start).sort((a,b) => a-b)
        const end = intervals.map(i => i.end).sort((a,b) => a-b)

        let endPtr = 0
        let startPtr = 0

        let max = 0
        let room = 0
        while (startPtr < len){

        if (start[startPtr] < end[endPtr]){
            startPtr++
            room++
            max = Math.max(room,max)
        } else {
            room--
            endPtr++
        }
        }

        return max
    }
}          