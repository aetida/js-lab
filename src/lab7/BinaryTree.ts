
export class TreeNode<T> {
  value: T;
  left: TreeNode<T> | null = null;
  right: TreeNode<T> | null = null;
  parent: TreeNode<T> | null = null;

  constructor(value: T) {
    this.value = value;
  }
}

export class BinaryTree<T> {
  root: TreeNode<T> | null = null;

  constructor(rootValue?: T) {
    if (rootValue !== undefined) {
      this.root = new TreeNode(rootValue);
    }
  }

  // BFS: обход в ширину
  bfs(): T[] {
    if (!this.root) return [];

    const result: T[] = [];
    const queue: TreeNode<T>[] = [this.root];
    let head = 0;

    while (head < queue.length) {
      const node = queue[head++];
      result.push(node.value);

      if (node.left) {
        queue.push(node.left);
      }

      if (node.right) {
        queue.push(node.right);
      }
    }

    return result;
  }

  // DFS Preorder: Root -> Left -> Right
  preorder(): T[] {
    if (!this.root) return [];

    const result: T[] = [];
    const stack: TreeNode<T>[] = [this.root];

    while (stack.length > 0) {
      const node = stack.pop()!;
      result.push(node.value);

      // Правый добавляем первым, чтобы левый обработался раньше
      if (node.right) {
        stack.push(node.right);
      }

      if (node.left) {
        stack.push(node.left);
      }
    }

    return result;
  }

  // DFS Inorder: Left -> Root -> Right
  inorder(): T[] {
    const result: T[] = [];
    const stack: TreeNode<T>[] = [];
    let current = this.root;

    while (current !== null || stack.length > 0) {
      // Идем максимально влево
      while (current !== null) {
        stack.push(current);
        current = current.left;
      }

      // Обрабатываем узел
      current = stack.pop()!;
      result.push(current.value);

      // Переходим вправо
      current = current.right;
    }

    return result;
  }

  // DFS Postorder: Left -> Right -> Root
  postorder(): T[] {
    if (!this.root) return [];

    const result: T[] = [];
    const stack: TreeNode<T>[] = [this.root];
    const reversedResult: T[] = [];

    while (stack.length > 0) {
      const node = stack.pop()!;
      reversedResult.push(node.value);

      // Левый добавляем первым, чтобы правый обработался раньше
      if (node.left) {
        stack.push(node.left);
      }

      if (node.right) {
        stack.push(node.right);
      }
    }

    // Переворачиваем результат
    return reversedResult.reverse();
  }
}
