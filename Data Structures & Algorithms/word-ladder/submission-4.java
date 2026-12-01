class Solution {
    public int ladderLength(String beginWord, String endWord, List<String> wordList) {
        if (!wordList.contains(endWord))
            return 0;
        Map<String,List<String>> map = new HashMap();
        wordList.add(beginWord);
        for (String word:wordList){
            for (int i =0 ;i<word.length();i++){
                String pattern = word.substring(0,i)+ "*" +word.substring(i+1);
                map.computeIfAbsent(pattern, k -> new ArrayList<String>()).add(word);
            }
        }
        
        System.out.print(map);
        Queue<String> queue = new LinkedList<>();
        Set<String> visited = new HashSet<>();
        queue.offer(beginWord);
        int res = 1;
        while (!queue.isEmpty()){
            int size = queue.size();
            for (int j = 0; j < size;j++){
                String word = queue.poll();
                if (word.equals(endWord))
                    return res;
                for (int i = 0; i<word.length(); i++){
                    String pattern = word.substring(0,i)+ "*" +word.substring(i+1);
                    List<String> patternMatch = map.getOrDefault(pattern, Collections.emptyList());
                    for (String matchWord:patternMatch){
                        if (!visited.contains(matchWord)){
                            queue.offer(matchWord);
                            visited.add(matchWord);
                        }
                    }
                }
            }
            res++;
        }
        return 0;
    }
}
