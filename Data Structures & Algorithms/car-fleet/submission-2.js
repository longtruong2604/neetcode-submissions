class Solution {
    /**
     * @param {number} target
     * @param {number[]} position
     * @param {number[]} speed
     * @return {number}
     */
    carFleet(target, position, speed) {
        const len = position.length
        let res = len

        const cars = position.reduce((acc, cur, idx)=>{
            const car = {
                position: cur,
                speed: speed[idx]
            }
            return acc.concat(car)
        },[]
        )

        cars.sort((carA,carB) => carB.position - carA.position)
        console.log(cars)

        let carAheadIdx


        for (let i = 0; i < len; i++){
            if (carAheadIdx !== undefined){
                const car = cars[i]
                const carAhead = cars[carAheadIdx]
                console.log("current",(target - car.position) / car.speed)
                console.log("ahead",(target - carAhead.position) / carAhead.speed)
                if ((target - car.position) / car.speed <= (target - carAhead.position) / carAhead.speed){
                    res--
                    continue
                }
            }
            carAheadIdx = i
        }
        return res
    }
}
