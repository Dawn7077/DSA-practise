class Node{
    constructor(v){
        this.val =v
        this.left =null
        this.right = null
    }
}
class BST{
    constructor(){
        this.root =null 
    }
    add(v){
        let node = new Node(v)
        if(!this.root){
            this.root = node
        }else{
            let temp =this.root
            while(temp){
                if(temp.val===v)return
                if(temp.val>v){
                    if(!temp.left){
                        temp.left = node
                        return
                    }
                    temp= temp.left
                }else{
                    if(!temp.right){
                        temp.right =node
                        return
                    }
                    temp = temp.right
                }
            }
        }
    }
    
    search(v){
        if(this.root===null)return null
        let temp = this.root
        while(temp){
            if(temp.val===v)return true
            
            if(temp.val>v){
                if(!temp.left)return false
                temp = temp.left
            }else{
                if(!temp.right)return false
                temp = temp.right
            }
        }
        
    }
    
    bfs(){
        let temp =this.root
        if(!temp)return undefined
        let q =[],i=0 // each node left and right 
        let res =[]
        q.push(temp)
        while(i<q.length){
            let t = q[i]
            res.push(t.val)
            if(t.left)q.push(t.left)
            if(t.right)q.push(t.right)
            
            
            
            i++
        }
        
        return res
        
    }
    
    dfsPre(node=this.root,data=[]){
        if(!node)return data
        
        if(node.left)this.dfsPre(node.left,data)
        data.push(node.val)
        if(node.right)this.dfsPre(node.right,data)
        
        return data
    }
    
    minRec(node=this.root){
        if(!node)return null
        if(!node.left)return node.val
        return this.minRec(node.left)
    }
    
    maxRec(node=this.root){
        if(!node)return null
        if(!node.right)return node.val
        return this.maxRec(node.right)
    }
    
    deleteNode(v){
        this.root = this.delete(this.root,v)
    }
    //inordersuccesor
    delete1(node,v){
        if(!node)return null
        if(v< node.val){
           node.left = this.delete(node.left,v)
        }
        else if(v > node.val){
            node.right= this.delete(node.right,v)
        }else{
            if(!node.left && !node.right){
                return null
            }
            else if(!node.left)return node.right
            else if(!node.right)return node.left
            else{
                let t  =this.minRec(node.right)
                node.val = t
                node.right = this.delete(node.right,node.val)
            }
            
        }
        
        return node
    }
    //inorderpredecessor
    delete(node,v){
        if(!node)return null
        if(v<node.val) node.left = this.delete(node.left,v)
        else if(v>node.val) node.right = this.delete(node.right,v)
        else{
            if(!node.right && !node.left)return null
            else if(!node.left)return node.right
            else if(!node.right)return node.left
            else{
                node.val =this.maxRec(node.left)
                node.left = this.delete(node.left,node.val)
            }
        }
        
        return node
        
    }
    
    heightR(node =this.root){
        if(!node)return -1
        let leftH = this.height(node.left)
        let rightH = this.height(node.right)
        
        return Math.max(leftH,rightH)+1
    }
    
    height(){
        let q=[]
        let node=this.root
        if(!node)return -1
        let h=-1
        q.push(node)
        while(q.length){
            let s = q.length
            for(let i =0;i<s;i++){
                node = q.shift() 
                if(node.left)q.push(node.left)
                if(node.right)q.push(node.right) 
            }
            h++
        }
        
        return h
    }
    
    dfspreR(node=this.root,data=[]){
        if(!node)return data
        data.push(node.val)
        if(node.left)this.dfspreR(node.left,data)
        if(node.right)this.dfspreR(node.right,data)
        
        return data
        
    }
    
    bfsStart(){
        return this.bfsR( [this.root],[])

    }
    
    bfsR( q ,data ){
        let node = q.shift()
        if(!node)return data
        data.push(node.val)
        if(node.left)q.push(node.left)
        if(node.right)q.push(node.right)
        
        this.bfsR(q,data)
        
        return data
        
    }
    
}

const t = new BST()
t.add(10)
t.add(5)
t.add(7)
t.add(3)
t.add(6)
t.add(9)
t.add(12)
t.add(11)
t.add(17)
t.add(14)
t.add(18)

console.log(t.dfsPre())
console.log(t.dfsPre())
console.log(t.bfsStart())