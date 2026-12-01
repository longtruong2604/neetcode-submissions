class Solution {
    /**
     * @param {number} n
     * @param {number[][]} flights
     * @param {number} src
     * @param {number} dst
     * @param {number} k
     * @return {number}
     */
    findCheapestPrice(n, flights, src, dst, k) {
        let cost = Array(n).fill(Number.MAX_VALUE)
        cost[src] = 0
        for (let step = 0; step < k+1; step++){
            const temp = [...cost]
            for (let [start,end,weight] of flights){
                if (cost[start] + weight <= temp[end])
                    temp[end] = cost[start]+ weight
            }
            cost = [...temp]
            console.log(cost)
        }
        return cost[dst] === Number.MAX_VALUE ? -1 : cost[dst]
    }
}
