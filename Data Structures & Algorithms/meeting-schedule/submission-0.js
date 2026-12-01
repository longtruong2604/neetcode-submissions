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
     * @returns {boolean}
     */
    canAttendMeetings(intervals) {
        const len = intervals.length

        if (len === 1) return true

        const sortedIntervals = intervals.sort((a,b) => a.start - b.start)
        for (let i = 1; i < len ; i++){
            if (sortedIntervals[i].start < sortedIntervals[i - 1].end){
                return false
            }
        }
        return true
    }
}
