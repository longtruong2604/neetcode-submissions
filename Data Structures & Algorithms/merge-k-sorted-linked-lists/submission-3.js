/**
 * const { MinPriorityQueue } = require('@datastructures-js/priority-queue');
 */

/**
 * Definition for singly-linked list.
 * class ListNode {
 *     constructor(val = 0, next = null) {
 *         this.val = val;
 *         this.next = next;
 *     }
 * }
 */

class Solution {
    /**
     * @param {ListNode[]} lists
     * @return {ListNode}
     */
    mergeKLists(lists) {
    const minHeap = new MinPriorityQueue((node) => node.val);
    let dummy = new ListNode()
    let current = dummy
    for (const list of lists) {
            if (list !== null) {
                minHeap.enqueue(list);
            }
        }

    while (!minHeap.isEmpty()){
        let smallestNode = minHeap.dequeue();
        current.next = smallestNode
        current = current.next
        console.log("hehe",smallestNode)
        if (smallestNode.next !== null) {
            console.log(smallestNode.next)
                minHeap.enqueue(smallestNode.next);
        }
    }
    return dummy.next
  }
}
