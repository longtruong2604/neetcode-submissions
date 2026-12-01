class Solution {
    public int networkDelayTime(int[][] times, int n, int k) {
        List<Integer> cost = new ArrayList<>(Collections.nCopies(n, Integer.MAX_VALUE));
        cost.set(k-1,0);
        for (int i = 0; i < n; i++){
            List<Integer> temp = new ArrayList<>(cost);
            for (int[] time:times){
                int start = time[0] -1;  // First element of time array
                int end = time[1] - 1;    // Second element of time array
                int weight = time[2];      

                // Remember to only check if the start node is already reachable                  
                if (cost.get(start) != Integer.MAX_VALUE && cost.get(start) + weight < temp.get(end)){
                    temp.set(end, cost.get(start) + weight);
                }
            };
            cost = temp;
        }
        return (Collections.max(cost) == Integer.MAX_VALUE) ? -1 : Collections.max(cost);
    }
}
