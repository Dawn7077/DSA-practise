class Node{
    constructor(v){
        this.val = v
        this.left = null
        this.right= null
    }
}

// . . . 5 . . . 
// . 3 . . . 7 . 
// 1 . 4 . 6 . 9
class BST{
    constructor(){ 
        this.root = null
    }
    insert(v){
        const node = new Node(v)
        if(!this.root){
            this.root=node
            return
        } 
        let temp = this.root
        while(temp){
            if(temp.val===v){
                return 
            }
            if(temp.val>v){
                if(!temp.left){
                    temp.left = node
                    return
                }
                temp = temp.left
            }else{
                if(!temp.right){
                    temp.right = node
                    return
                }
                temp = temp.right
            }
        }
        
    }
    includes(v){ 
        if(!this.root){ 
            return
        } 
        let temp = this.root
        while(temp){
            if(temp.val===v){
                return [true,temp]
            }
            if(temp.val>v){
                if(!temp.left){
                    temp.left = node
                    return
                }
                temp = temp.left
            }else{
                if(!temp.right){
                    temp.right = node
                    return
                }
                temp = temp.right
            }
        }
        
    }
            
    
    get(v){
        let temp =this.root
        if(!temp)return undefined
        while(temp){
            if(temp.val===v)return temp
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
    
    // . . . . 10 . . . .
    // . . 5 . . . 7 . . 
    // . 1 . 3 . 6 . 9 .
    // 1 . 4 . 6 . 9 . 5
    // []
    BFSearch(){
        if(this.root===null)return
        
        let que  = []
        let data = []
        let temp = this.root
        que.push(temp)
        data.push(temp.val)
          
        while(temp && que.length!==0){
            temp = que.shift()
            if(temp.left){
                que.push(temp.left)
                data.push(temp.left.val)
            }
            if(temp.right){
                que.push(temp.right)
                data.push(temp.right.val)
            }
        }
        
        return {que,data}
    }
    
    bfs(){
        if(!this.root)return
        let que = []
        let data =[]
        let temp = this.root
        que.push(temp)
        let h=1
        
        while(que.length){
            temp = que.shift()
            data.push(temp.val)
            
            if(temp.left)que.push(temp.left)
            if(temp.right)que.push(temp.right)
            let n = data.length
            // if(((2 ^h )-1)<n){
            //     console.log(data,'\nn',n,'h',h)
            //     h++}
            
        }
        
        // return {data,height:h}
        return data
    }


    dfsPreOrd(node=this.root,data=[]){
        if(!node)return data
        data.push(node.val)

        // if(node.left) this.dfsPreOrd(node.left,data)
        // if(node.right) this.dfsPreOrd(node.right,data)
        this.dfsPreOrd(node.left,data)
        this.dfsPreOrd(node.right,data)

        return data
    }
    
    
    
    
    // ignore this disp() still working 
    disp(){
        let temp =this.root
        let prev =null
        if(!temp)return null
        while(temp){
            console.log(temp.val)
            if(temp.left){
                prev = temp
                temp = temp.left
            }else if(temp.right){
                temp = temp.right
            }
        }
    }
    
    insertBinaryT(v){
        const node = new Node(v)
        if(!this.root){
            this.root = node
            return
        }
        let temp = this.root
        let que =[]
        que.push(temp)
        while(que.length){
            temp = que.shift()
            if(!temp.left){
                temp.left = node
                return
            }else{
                que.push(temp.left)
            }
            
            if(!temp.right){
                temp.right =node
                return
            }else{
                que.push(temp.right)
            }
        }
    }
     
    searchBinaryT(v){ 
        if(!this.root){ 
            return
        }
        let temp = this.root
        let que =[]
        que.push(temp)
        while(que.length){
            temp = que.shift()
            if(temp.val ===v)return temp
            if(temp.left){
                que.push(temp.left) 
            }
            
            if(temp.right){ 
                que.push(temp.right)
            }
        }
    }
     
    
}

     // . . . . 10 . . . .
    // . . 5 . . . 12 . . 
    // . 3  7 .  .  17 .
    // 1 .4  . 6 . 9 . 5
    // []
const n = new BST()
n.insert(10)
n.insert(5)
n.insert(7)
n.insert(3)
n.insert(6)
n.insert(9)
n.insert(12)
n.insert(17)
n.insert(14)
n.insert(18)

// console.log(n.BFSearch());
console.log(n.bfs());
console.log(n.dfsPreOrd());




// ======================================================================================================


class Node{
    constructor(v){
        this.val=v
        this.left =null
        this.right =null
    }
}
class tree{
    constructor(v){
        this.root=null
    }
    
    insert(v){
        const node = new Node(v)
        if(!this.root){
            this.root = node
            return
        }
        let temp =this.root
        while(temp){
            if(temp.val ===v)return
            if(temp.val>v){
                if(!temp.left){
                    temp.left = node
                    return
                }
                temp = temp.left
                
            }
            else{
                if(!temp.right){
                    temp.right = node
                    return
                }
                temp = temp.right
            }
        }
        
    }
    
    search(v){
        let temp =this.root,i=1
        if(!temp)return undefined
        
        while(temp){
            if(temp.val===v)return [ `step:${i}`,true,v].join(' ')
            if(temp.val>v){
                if(!temp.left){
                    return undefined
                }
                temp=temp.left
                i++
            }else{
                if(!temp.right){
                    return undefined
                }
                temp =temp.right
                i++
            }
        }
    }
    
    bfs(){
        let temp= this.root
        if(!temp)return undefined
        let que =[]
        let data =[]
        que.push(temp)
        while(que.length){
            temp = que.shift() 
            data.push(temp.val)
            
            if(temp.left) que.push(temp.left)
            if(temp.right) que.push(temp.right)
            
        }
        
        return data
    }
    
    bfsOptimizedQ(){
        let temp= this.root
        if(!temp)return null
        let que =[]
        let data=[]
        que.push(temp)
        let i=0
        while(que.length>i){
            temp = que[i]
            i++
            data.push(temp.val)
            if(temp.left)que.push(temp.left)
            if(temp.right) que.push(temp.right)
            
        }
        return data
    } 
    
    dfsPre(node=this.root,data=[]){
        if(!node)return data
        
        data.push(node.val)
        
        if(node.left)this.dfsPre(node.left,data)
        if(node.right)this.dfsPre(node.right,data)
        
        return data
        // [10,5,3,7,6,9,12,11,17,14,18]
    }
    
    dfsInOrd(node=this.root,data=[]){
        if(!node)return data
        
        if(node.left)this.dfsInOrd(node.left,data)
        data.push(node.val)
        if(node.right)this.dfsInOrd(node.right,data)
        
        return data
        
        // [3,5,6,7,9,10,11,12,14,17,18]
    }
    
    dfsPostOrd(node=this.root,data=[]){
        if(!node)return data
        
        if(node.left)this.dfsPostOrd(node.left,data)
        if(node.right)this.dfsPostOrd(node.right,data)
        data.push(node.val)
        
        return data
        
        // [3,6,9,7,5,11,14,18,17,12,10]
    }
    
    min(){
        let temp =this.root
        if(!temp)return undefined
        while(temp){
            if(!temp.left){
                return temp.val
            }
            temp= temp.left
        }
    }
    
    max(){
        let temp = this.root
        if(!temp)return undefined
        
        while(temp.right){ 
            temp=temp.right
        }
        return temp.val
    }
    
    minRec(node=this.root){
        if(!node)return null
        if(!node.left)return node.val
        return this.minRec(node.left)
    }
    
    maxRec(node=this.root){
        if(!node)return null
        if(!node.right) return node.val
        
        return this.maxRec(node.right)
        
    }
    
    deleteNode(v){
           this.deletePre(this.root,v)  // set to root  if any leaf node changes parents/root should update its child 
    }
    // no child node
    // 1 child node
    // 2 child nodes
    
    
    delete(node,v){
        if(!node)return node //why not return null
        
        if(v<node.val){
            node.left = this.delete(node.left,v)
        }
        else if(v>node.val){
            node.right = this.delete(node.right,v)
        }else{
            if(!node.right && !node.left){ // no child
                return null 
            }else if(!node.left){ // 1 child
                return node.right
            }else if(!node.right){
                return node.left
            }else{
                node.val = this.minRec(node.right)
                node.right = this.delete(node.right,node.val)
            }
            
        }
        return node
        
    }
    
    deletePre(node,v){
        if(!node)return null
        if(v<node.val){
            node.left = this.deletePre(node.left,v)
        }
        else if(v>node.val){
            node.right = this.deletePre(node.right,v)
        }else{
            if(!node.right && !node.left){
                return null
            }
            else if(!node.left){
                return node.right
            }
            else if(!node.right){
                return node.left
            }
            
            node.val = this.maxRec(node.left)
            node.left = this.delete(node.left,node.val)
            
        }
        return node
        
        
        
    }

    //         10
    //       /     \
    //      5       12
    //    /  \      /  \
    //   3    7    11   17
    //       / \       / \
    //      6   9     14 18
    
    
}


const t = new tree()
t.insert(10)
t.insert(5)
t.insert(7)
t.insert(3)
t.insert(6)
t.insert(9)
t.insert(12)
t.insert(11)
t.insert(17)
t.insert(14)
t.insert(18)

 
console.log(t.dfsInOrd());
console.log(t.deleteNode(10));
console.log(t.dfsPre());

t.insert(20)

console.log(t.bfs());