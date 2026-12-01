class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let low = prices[0], high = prices[0], profit = high - low
        for (let price of prices){
            if (price < low){
                low = price
                high = price
            }
            else if (price - low > profit){
                high = price
                profit = high - low
            }
            console.log(high,low)
        }
        console.log(high, low)
        return profit
    }
}
