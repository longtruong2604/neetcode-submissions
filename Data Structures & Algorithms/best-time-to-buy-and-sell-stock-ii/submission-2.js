class Solution {
    /**
     * @param {number[]} prices
     * @return {number}
     */
    maxProfit(prices) {
        let profit = 0
        let boughtAt //1
        if (prices.length === 1) return 0
        for (const price of prices){
            if (boughtAt !== undefined && price > boughtAt){
                profit += price - boughtAt
            }
            boughtAt = price
        }

        return profit
    }
}
