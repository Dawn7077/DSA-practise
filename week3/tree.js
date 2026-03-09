// BST
class Node {
    constructor(v){
        this.val = v
        this.left = null
        this.right = null
    }
}

class BST{
    constructor(){
        this.root=null
    }
    insert1(v){
        const node = new Node(v)
        if(this.root=== null){
            this.root=node
        }else{
            let temp = this.root
            while(temp){
                if(temp.val === v) return
                
                if(temp.val>v && temp.left){
                    temp= temp.left
                }else if(temp.val>v ){
                    temp.left= node
                    break
                }else if(temp.val<v && temp.right){
                    temp= temp.right
                }else if(temp.val<v ){
                    temp.right= node
                    break
                }
            }
            
        }
    }
    
    insert(v){
        const node = new Node(v)
        
        if(this.root ===null){
            this.root = node
            return this
        }
        
        let temp = this.root
        
        while(true){
            if(node.val === temp.val)return undefined
            
            if(node.val <temp.val){
                if(temp.left ===null){
                    temp.left =node
                    return node
                }
                temp = temp.left
            }else{
                if(!temp.right){
                    temp.right = node
                    return node
                }
                temp = temp.right 
            }
        }
        
    }
    
    includes(v){
        let temp = this.root
        if(!temp)return undefined
        while(temp){
            if(temp.val === v)return [`found:${v}`,temp]
            
            if(temp.val>v){
                if(!temp.left){
                    return undefined 
                }
                temp = temp.left
            }else{
                if(!temp.right){
                    return undefined
                }
                temp = temp.right
            }
        }
        
        
    }
    
    delete(v){
        let temp =this.root
        let prev = null
        
        if(!temp)return undefined 
        
        while(temp){
// . . .p  5 . . . 
//  . . t4  . 7
//  . .2   4.1   .6  9
//  1 .  3 
            if(temp.val === v){
                if(prev.val<v){
                 temp.left = temp.right //6=>9
                 prev.right = temp.left//  5=.6
                }else{
                    temp.right = temp.left 
                    
                }
                
            }
            
            if(temp.val < v){
                if(!temp.left){
                    return undefined
                }
                prev = temp
                temp = temp.left
            }else{
                if(!temp.right){
                    return undefined
                }
                prev = temp
                temp = temp.right
            }
            
            
            
        }
        
        
        
    }
    
}



const tree = new BST()
tree.insert(5)
tree.insert(3)
tree.insert(1)
tree.insert(7)
tree.insert(4)
tree.insert(6)
tree.insert(9)
console.log(tree.includes(6)); 










    



// . . . 5 . . . 
// . 3 . . . 7 . 
// 1 . 4 . 6 . 9
// dept =3 => 2n +1




// so i thought of printing the node val 
// first we have to find the max dept of the tree a 
// . . . 5 . . . 
// . 3 . . . 7 . 
// 1 . 4 . 6 . 9
// dept =3 => 2n +1

// to get the orderly pattern we can use that formula to space evenly all node and its leaf node 
// to print it we can may be recursive call it the node 
// as in like at each nodes leaf they will have right and left and those node again will have right and left so to print all those we can use a recursive approach 
// for each iterative depth 
// like     root 
//       n1       n2
// n3     n4   n5  n6

// While experimenting, ask yourself:
// Do I print level by level?
// Or do I print by calculating horizontal positions?
// Do I use BFS?
// Or pure recursion?
// How do I represent “empty spaces”?