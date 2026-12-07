# Binary Tree

## Introduction
This is a project I made to test my programming skills on making a binary tree data structure.

## Files
`binary_tree.js`: It's the main core for the project function.
`mergeSort.js`: A auxiliary algorithm file for sorting inputs for the buildTree function.
`removeDuplicate.js`: A algorithm that removes all duplicates from a array.

## Usage

```js
const tree = new Tree([1, 7, 4, 23, 8, 9, 4, 3, 5, 7, 9, 67, 6345, 324]);
```

The constructor sorts the array, removes duplicates, and builds a balanced BST using the private `buildTree()` helper, which returns the root node.

### Methods

| Method | Description | Returns |
| --- | --- | --- |
| `prettyPrint(node, prefix, isLeft)` | Logs the tree to the console in a structured format. Pass the root node. | `undefined` |
| `includes(value)` | Checks whether a value exists in the tree. | `true` / `false` |
| `insert(value)` | Inserts a new node while preserving the BST property. Does nothing if the value already exists. | `undefined` |
| `deleteItem(value)` | Removes the node with the given value (handles leaf, one-child, and two-child cases). Does nothing if the value isn't found. | `undefined` |
| `levelOrderForEach(callback)` | Breadth-first traversal; calls `callback` with each value. | `undefined` |
| `inOrderForEach(callback)` | Depth-first traversal: left → root → right. | `undefined` |
| `preOrderForEach(callback)` | Depth-first traversal: root → left → right. | `undefined` |
| `postOrderForEach(callback)` | Depth-first traversal: left → right → root. | `undefined` |
| `height(value)` | Number of edges on the longest path from the node down to a leaf. | number, or `undefined` if not found |
| `depth(value)` | Number of edges from the node up to the root. | number, or `undefined` if not found |
| `isBalanced()` | Checks that every node's left and right subtree heights differ by at most 1. | `true` / `false` |
| `rebalance()` | Rebuilds an unbalanced tree from an in-order traversal of its values. | `undefined` |

> All traversal methods throw an `Error` if no callback is provided.

### Examples

**Print the tree**
```js
tree.prettyPrint(tree.root);
```

**Check for a value**
```js
tree.includes(23);  // true
tree.includes(100); // false
```

**Insert and delete**
```js
tree.insert(50);
tree.insert(50);     // no effect, value already exists
tree.deleteItem(4);
tree.deleteItem(999); // no effect, value not in tree
```

**Traversals**
```js
const values = [];
tree.inOrderForEach((value) => values.push(value));
console.log(values); // sorted order, e.g. [1, 3, 4, 5, 7, 8, 9, 23, 67, 324, 6345]

tree.levelOrderForEach((value) => console.log(value));
tree.preOrderForEach((value) => console.log(value));
tree.postOrderForEach((value) => console.log(value));

tree.levelOrderForEach(); // Error: a callback is required
```

**Height and depth**
```js
tree.height(23);   // edges from node 23 to its deepest leaf
tree.depth(23);    // edges from root to node 23
tree.height(1000); // undefined
```

**Balance**
```js
tree.isBalanced(); // true

[100, 200, 300, 400].forEach((n) => tree.insert(n));
tree.isBalanced(); // false

tree.rebalance();
tree.isBalanced(); // true
```

