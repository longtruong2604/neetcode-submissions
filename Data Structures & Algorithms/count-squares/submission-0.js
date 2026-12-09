class CountSquares {
    constructor() {
        this.candidatesX = new Map()
    }

    /**
     * @param {number[]} point
     * @return {void}
     */
    add(point) {
        const [x,y] = point
        if (!this.candidatesX.get(x)) this.candidatesX.set(x, new Map())

        const candidateX = this.candidatesX.get(x)

        candidateX.set(y, (candidateX.get(y) ?? 0) + 1) //set the count for matching point
        
    }

    /**
     * @param {number[]} point
     * @return {number}
     */
    count(point) {

        const [queryX, queryY] = point

        const candidateX = this.candidatesX.get(queryX)
        if (!candidateX) return 0
        let count = 0 

        for (let [Y, dupCount] of candidateX){
            if (Y === queryY) continue

            const side = Math.abs(Y - queryY)

            for (let X of [queryX + side, queryX - side]){
                const candidateX = this.candidatesX.get(X)
                const sameYCount = candidateX?.get(queryY) ?? 0
                const otherYCount = candidateX?.get(Y) ?? 0

                count += dupCount * sameYCount * otherYCount
            }
        }

        return count
    }
}
