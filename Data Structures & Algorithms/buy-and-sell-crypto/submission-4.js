class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let low = prices[0], profit = 0
        for (let price of prices){
            if (price < low){
                low = price
            }
            else if (price - low > profit){
                profit = price - low
            }
        }
        return profit
    }
}
