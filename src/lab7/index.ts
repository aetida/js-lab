
import { BinaryTree, TreeNode } from "./BinaryTree";

const tree = new BinaryTree<number>(1);

const root = tree.root!;

//           1
//         /   \
//        2     3
//       / \   / \
//      4   5 6   7

root.left = new TreeNode(2);
root.right = new TreeNode(3);

root.left.parent = root;
root.right.parent = root;

root.left.left = new TreeNode(4);
root.left.right = new TreeNode(5);
root.right.left = new TreeNode(6);
root.right.right = new TreeNode(7);

root.left.left.parent = root.left;
root.left.right.parent = root.left;
root.right.left.parent = root.right;
root.right.right.parent = root.right;

console.log("BFS:", tree.bfs());
console.log("DFS Preorder:", tree.preorder());
console.log("DFS Inorder:", tree.inorder());
console.log("DFS Postorder:", tree.postorder());
