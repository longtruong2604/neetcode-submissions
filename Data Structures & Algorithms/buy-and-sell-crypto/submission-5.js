class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let buy = prices[0], res = 0
        for (let price of prices){
            if (price < buy)
                buy = price
            else res = Math.max(res,price - buy)
        }
        return res
    }
}
