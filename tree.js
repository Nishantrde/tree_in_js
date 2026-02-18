class TreeNode{
    constructor(value){
        this.value = value
        this.right = null
        this.left = null
    }
    push(value) {
        // while(this.left!=null && this.right!=null){

        // }
        if(this.right == null){
            let node = new TreeNode(value) 
            this.right = node
        }
        else{
            let node = TreeNode(value)
            this.left = node
        }
    }
    
}
let root = new TreeNode(1)
//root.left = new TreeNode(2)
//root.right = new TreeNode(3)
root.push(2)
// root.left.left = new TreeNode(23)

console.log(root)


