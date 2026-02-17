class TreeNode{
    constructor(value){
        this.value = value
        this.right = null
        this.left = null
    }
    
}
let root = new TreeNode(1)
root.left = new TreeNode(2)
root.right = new TreeNode(3)

console.log(root)


