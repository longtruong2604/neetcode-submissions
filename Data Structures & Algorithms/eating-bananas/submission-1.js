class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */

    calcTime(piles, speed) {
        return piles.reduce((total, cur) => total + Math.ceil(cur / speed), 0);
    }

    minEatingSpeed(piles, h) {
        let left = 1; // The minimum possible speed
        let right = Math.max(...piles); // The maximum possible speed

        while (left < right) {
            let mid = Math.floor((left + right) / 2);
            const temp = this.calcTime(piles, mid);

            if (temp <= h) {
                right = mid; // Try a smaller speed
            } else {
                left = mid + 1; // Try a larger speed
            }
        }

        return left;
    }
}
