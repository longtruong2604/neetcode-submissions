    class Solution {
        /**
         * @param {string} s
         * @param {string} t
         * @return {string}
         */
        minWindow(s, t) {
            let start = 0 
            let matches = 0
            let res = [-1,Number.POSITIVE_INFINITY]

            let targetMap = new Map(), currentMap = new Map()

            for (let c of t){
                targetMap.set(c,(targetMap.get(c)??0) + 1)
            }

            for (let end = 0 ; end < s.length ; end++){
                currentMap.set(s[end],(currentMap.get(s[end])??0) + 1)
                if (currentMap.get(s[end]) === targetMap.get(s[end]))
                    matches++
                while (matches === targetMap.size){
                    if (end - start < res[1]-res[0])
                        res = [start,end]
                    currentMap.set(s[start],currentMap.get(s[start]) - 1)
                    if (targetMap.has(s[start]) && currentMap.get(s[start]) < targetMap.get(s[start]))
                        matches--
                    start++
                }
            }
            return res[0] === -1 ? '' :  s.slice(res[0],res[1]+1)
        }
    }
