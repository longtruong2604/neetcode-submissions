/*
// Definition for a Node.
class Node {
    int val;
    Node next;
    Node random;

    public Node(int val) {
        this.val = val;
        this.next = null;
        this.random = null;
    }
}
*/

class Solution {
    public Node copyRandomList(Node head) {
        if (head == null) return null;
        Node cur = head;
        while (cur != null){
            System.out.println("bebe");
            Node newNode = new Node(cur.val);
            newNode.next = cur.next;
            cur.next = newNode;
            cur = newNode.next;
        }
        cur = head;
        while (cur != null){
            System.out.println("hehe");
            if (cur.random != null) {
                cur.next.random = cur.random.next;
            }
            cur = cur.next.next;
        }

        Node clonedHead = head.next;
        cur = head;
        Node clonedCur = clonedHead;
        while (clonedCur.next != null){
            System.out.println("keke");
            cur.next = clonedCur.next;
            cur = cur.next;
            clonedCur.next = cur.next;
            clonedCur = clonedCur.next;
        }
        cur.next = null;
        return clonedHead;
    }
}
