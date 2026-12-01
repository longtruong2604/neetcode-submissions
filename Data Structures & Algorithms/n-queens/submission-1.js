class Solution {
    /**
     * @param {number} n
     * @return {string[][]}
     */
    solveNQueens(n) {
        const upDiag = new Set()
        const downDiag = new Set()
        const col = new Set()

        const board = new Array(n).fill().map(()=>new Array(n).fill('.'))
        const res = []
        const recur = (r) => {
            if (r===n) return res.push(board.map(row=>row.join('')))
            for (let c=0;c<n;c++){
                if (!upDiag.has(r+c) && !downDiag.has(r-c) && !col.has(c)){
                    upDiag.add(r+c)
                    downDiag.add(r-c)
                    col.add(c)
                    board[r][c]='Q'
                } else {continue}
                recur(r+1)
                upDiag.delete(r+c)
                downDiag.delete(r-c)
                col.delete(c)
                board[r][c]='.'
            }
        }
        recur(0)
        return res
    }
}