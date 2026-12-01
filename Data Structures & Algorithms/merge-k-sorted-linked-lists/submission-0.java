/**
 * Definition for singly-linked list.
 * public class ListNode {
 *     int val;
 *     ListNode next;
 *     ListNode() {}
 *     ListNode(int val) { this.val = val; }
 *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }
 * }
 */

class Solution {
    public ListNode mergeKLists(ListNode[] lists) {
        ListNode dummy = new ListNode();
        ListNode current = dummy;
        while (true){
            ListNode min = null;
            int minIndex = -1;
            for (int i = 0; i < lists.length; i++){
                if (lists[i] == null)
                    continue;
                if (min == null || min.val > lists[i].val){
                    min = lists[i];
                    minIndex = i;
                }
            }
            if (min == null)
                return dummy.next;
            current.next = min;
            current = current.next;
            lists[minIndex] = lists[minIndex].next;
        }
    }
}
