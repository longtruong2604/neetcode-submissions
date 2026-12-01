class Solution {
    public int[] minInterval(int[][] intervals, int[] queries) {
        int[] resArr= new int[queries.length];
        for (int index = 0; index < queries.length;index++){
            int query = queries[index];
            int res = -1;
            int minLength = 100;
            for (int i=0;i < intervals.length ;i++){
                int start = intervals[i][0], end = intervals[i][1];
                boolean inRange = start <= query && query <= end;
                if (inRange){
                    int length = end - start + 1;
                    System.out.println(length);
                    if (length < minLength){
                        minLength = length;
                        res = i;
                    }
                }
            }
            if (minLength == 100){
                resArr[index]=-1;
            } else {
                resArr[index]=minLength;
            }
        }
        return resArr;
    }
}
