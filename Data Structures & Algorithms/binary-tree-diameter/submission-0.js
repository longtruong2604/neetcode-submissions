/**
 * Definition for a binary tree node.
 * class TreeNode {
 *     constructor(val = 0, left = null, right = null) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */

class Solution {
    /**
     * @param {TreeNode} root
     * @return {number}
     */
    constructor() {
        this.maxDiameter = 0;  // To keep track of the maximum diameter
    }
    diameterOfBinaryTree(root) {
        this.helper(root)
        return this.maxDiameter
    }

    helper(root){
        if (!root) return 0;
    
    // Recursively calculate the height of the left and right subtrees
    let leftHeight = this.helper(root.left);
    let rightHeight = this.helper(root.right);
        console.log(this.maxDiameter,leftHeight+rightHeight)
        this.maxDiameter = Math.max(this.maxDiameter,leftHeight+rightHeight)
        return 1 + Math.max(leftHeight,rightHeight)
    }
}
