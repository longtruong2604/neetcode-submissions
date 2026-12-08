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

class Codec {
    /**
     * Encodes a tree to a single string.
     *
     * @param {TreeNode} root
     * @return {string}
     */
    serialize(root) {
        const res = []

        function dfs(node) {
            if (!node) {
                res.push('N') 
                return
            }

            res.push(node.val)
            
            dfs(node.left)
            dfs(node.right)
        }

        dfs(root)
        
        return res.join(',')
    }

    /**
     * Decodes your encoded data to tree.
     *
     * @param {string} data
     * @return {TreeNode}
     */
    deserialize(data) {
        const arr = data.split(',')
        let i = 0

        function dfs(){
            if (arr[i] === 'N') {
                i++
                return null
            }

            const current = new TreeNode(arr[i])

            i++
            current.left = dfs(current.left)
            current.right = dfs(current.right)


            return current
        }

        return dfs()
    }
}
