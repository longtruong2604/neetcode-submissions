class Solution {
    /**
     * @param {number} n
     * @return {string[][]}
     */
    solveNQueens(n) {
        const upDiag = new Set()
        const downDiag = new Set()
        const column = new Set()

        const res = []
        const board = Array.from({length:n},()=>Array(n).fill('.'));
    const helper = (r)=> {
        if ( r==n ){
            res.push(board.map(row=>row.join('')))
            return
        }

        for (let c=0; c<n; c++){
            if (column.has(c) || upDiag.has(r+c) || downDiag.has(r-c))
                continue
            column.add(c);
            downDiag.add(r - c);
            upDiag.add(r + c);
            board[r][c] = 'Q';

            helper(r+1)

            column.delete(c);
            downDiag.delete(r - c);
            upDiag.delete(r + c);
            board[r][c] = '.';

        }

    }
    helper(0);
        return res;
    }

}
