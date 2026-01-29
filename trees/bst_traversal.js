function bst_traversal(node) {
  // node != null
  if (node) {
    bst_traversal(root.left);
    visit(root);
    bst_traversal(root.right);
  }
}
