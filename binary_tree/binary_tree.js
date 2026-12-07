import { mergeSort } from "./mergeSort.js";
import { removeDuplicate } from "./removeDuplicate.js";
class Node {
  constructor(data) {
    this.data = data;
  }

  left = null;
  right = null;

  setLeft(left) {
    this.left = left;
  }
  setRight(right) {
    this.right = right;
  }
}

class Tree {
  constructor(root) {
    this.root = buildTree(root);
    this.length = 0;
  }

  includes(value) {
    return this.preOrderCompare(this.root, value);
  }

  preOrderCompare(root, searchValue) {
    if (root === null) {
      return;
    }
    if (root.data === searchValue) {
      return true;
    }
    if (
      this.preOrderCompare(root.left, searchValue) === true ||
      this.preOrderCompare(root.right, searchValue) === true
    ) {
      return true;
    }

    return false;
  }

  insert(value) {
    let curr = this.root;
    while (curr !== null) {
      if (curr.data === value) {
        return;
      }
      if (value < curr.data && curr.left !== null) {
        curr = curr.left;
      } else if (value > curr.data && curr.right !== null) {
        curr = curr.right;
      } else {
        break;
      }
    }
    if (value < curr.data) {
      curr.left = new Node(value);
    } else if (value > curr.data) {
      curr.right = new Node(value);
    }
  }

  getSucessor(curr) {
    curr = curr.right;
    while (curr !== null && curr.left !== null) {
      curr = curr.left;
    }
    return curr;
  }

  delNode(curr, searchValue) {
    if (curr === null) {
      return;
    }

    if (curr.data > searchValue) {
      curr = this.delNode(curr.left, searchValue);
    } else if (curr.data < searchValue) {
      curr = this.delNode(curr.right, searchValue);
    } else {
      if (curr.left === null) {
        return curr.right;
      }
      if (curr.right === null) {
        return curr.left;
      }

      const sucessor = this.getSucessor(curr);
      curr.data = sucessor.data;
      curr.right = this.delNode(curr.right, sucessor.data);
    }
  }

  levelOrder(root, callback, counter = 0) {
    if (root === null) {
      return null;
    }
    const queue = [];
    queue.push(root);
    while (queue.length > 0) {
      let current = queue[0];
      callback(current);
      counter++;
      if (current.left !== null) {
        queue.push(current.left);
      }
      if (current.right !== null) {
        queue.push(current.right);
      }
      queue.shift();
    }
  }

  inOrderForEach(root, callback) {
    if (root === null) {
      return;
    }
    this.inOrderForEach(root.left, callback);
    callback(root);
    this.inOrderForEach(root.right, callback);
  }

  preOrderForEach(root, callback, count = 0) {
    if (root === null) {
      return;
    }
    count;
    callback(root);
    this.preOrderForEach(root.left, callback);
    this.preOrderForEach(root.right, callback);
  }

  postOrderForEach(root, callback) {
    if (root === null) {
      return;
    }
    this.postOrderForEach(root.left, callback);
    this.postOrderForEach(root.right, callback);
    callback(root);
  }

  getNode(value, counter = 0) {
    let curr = this.root;
    while (curr !== null) {
      if (value > curr.data) {
        curr = curr.right;
      } else if (value < curr.data) {
        curr = curr.left;
      } else {
        return { curr, counter };
      }
      counter++;
    }
    return undefined;
  }

  height(value) {
    const root = this.getNode(value).curr;

    function getHeight(root, value) {
      if (root === null) {
        return -1;
      }

      let heightLeft = getHeight(root.left, value) + 1;
      let heightRight = getHeight(root.right, value) + 1;
      const maxHeight = Math.max(heightLeft, heightRight);
      return maxHeight;
    }
    return getHeight(root, value);
  }

  depth(value) {
    return this.getNode(value, 0).counter;
  }

  isBalanced() {
    const root = this.root;
    let boolean
    const calculateBalance = (root) => {
      let heightLeft, heightRight;
      if (root.left !== null) {
        heightLeft = this.height(root.left.data);
      }
      if (root.right !== null) {
        heightRight = this.height(root.right.data);
      }
      
      let difference = heightLeft - heightRight;

      if (difference <= 1 && heightLeft !== undefined && heightRight !== undefined && difference >= -1) {
        return true;
      }
      else if (difference > 1 || difference < -1) {
        return false;
      }

    }
    let checkValue = true;
    this.postOrderForEach(this.root, (root) => {
      if (calculateBalance(root) === false) {
        checkValue = false;
      };
    })
    return checkValue;
  }

  reBalance() {
    const array = [];
    this.levelOrder(this.root, (node) => {
      array.push(node.data)
    })
    this.root = buildTree(array);
  }
}

function buildTree(array) {
  if (Array.isArray(array)) {
    const sortedArray = removeDuplicate(mergeSort(array));
    let start = 0;
    let end = sortedArray.length;
    return buildBalancedTree(sortedArray, start, end);
  }
}

function buildBalancedTree(array, start, end) {
  const mid = Math.round((start + end) / 2);
  let root;
  if (array[mid] !== undefined) {
    root = new Node(array[mid]);
  } else {
    return null;
  }

  if (start > end) {
    return null;
  }
  root.setLeft(buildBalancedTree(array, start, mid - 1));
  root.setRight(buildBalancedTree(array, mid + 1, end));

  return root;
}

const prettyPrint = (node, prefix = "", isLeft = true) => {
  if (node === null || node === undefined) {
    return;
  }

  prettyPrint(node.right, `${prefix}${isLeft ? "│   " : "    "}`, false);
  console.log(`${prefix}${isLeft ? "└── " : "┌── "}${node.data}`);
  prettyPrint(node.left, `${prefix}${isLeft ? "    " : "│   "}`, true);
};

