// so if you wnat to check A, B connection with list of A[B,C], B[A]
// in row we will go to i=0 for A and in coloumn  j= 1(grid (1) pos) for B in grid [ [] [] [] ]
// =>
//  [
//              i=0/A
//             [0,1,1],
// j=1/B   [1,0,0],
//             [1,0,0]
// ] 


// also the other way works too  
// so i is the ind of nested array elements pos
// and j is the grid Matrix array elements/nestedarray position\

// let vertices = ["A","B","C"];
// let graph = [
//   [0,1,1],
//   [1,0,0],
//   [1,0,0]
// ];

// // Add new vertex D
// vertices.push("D"); // new index = 3
// let n = vertices.length; // 4

// // Add column to existing rows
// for (let row of graph) {
//     row.push(0);
// }

// // Add new row for D
// graph.push(new Array(n).fill(0));

// console.log(graph);


class Graph{
    constructor(){
        this.adjlist={}
    }
    addVertex(vx){
        if(!this.adjlist[vx]){
            this.adjlist[vx] = []
        }
        return true;
    }
    //connection
    Addedges(vx1,vx2){
        if(this.adjlist[vx1] && this.adjlist[vx2]){
            
            if(!this.adjlist[vx1].includes(vx2)) this.adjlist[vx1].push(vx2)
            if(!this.adjlist[vx2].includes(vx1))this.adjlist[vx2].push(vx1)
            
            return true
        }
        return false
        
    }
    
    removeEdg(vx1,vx2){
        if(this.adjlist[vx1] && this.adjlist[vx2]){
            // this.adjlist[vx1] = this.adjlist[vx1].filter(v=> v!==vx2)
            // this.adjlist[vx2] = this.adjlist[vx2].filter(v=> v!== vx1)
            // manual for loop 
            let a = this.adjlist[vx1]
            let n = this.adjlist[vx1].length
            this.adjlist[vx1]=[]
            for(let i=0; i<n;i++){
                if(a[i]===vx2)continue
                this.adjlist[vx1].push(a[i])
            }
            
            a=this.adjlist[vx2]
            n=this.adjlist[vx2].length
            this.adjlist[vx2]=[]
            for(let i=0;i<n;i++){
                if(a[i]===vx1)continue
                this.adjlist[vx2].push(a[i])
            }
            
            
            return true
        }
        return false
    }
    
    removeVert(vx){
        if(!this.adjlist[vx])return false
        while(this.adjlist[vx].length){
            let edg = this.adjlist[vx].pop()
            this.removeEdg(vx,edg)
        }
        delete this.adjlist[vx]
        return true
    }
    
    removeVxver2(vx){
        if(!this.adjlist[vx]) return null
        
        for(let edg of this.adjlist[vx]){ //concept just remove the vertex(vx) from other connections arrays
            this.adjlist[edg] = this.adjlist[edg].filter(v=> v!==vx)
        }
        delete this.adjlist[vx]
        return this 
    }
    
    bfs2(s){
        let q =[]
        let res =[]
        let vis =[]
        if(!this.adjlist[s])return false
        q.push(s)
        while(q.length){
            let t = q.shift() 
            res.push(t)
            vis.push(t)
            
            let a  = this.adjlist[t]
            for(let i=0;i<a.length;i++){ // for each of the edgs in a vertices
                if(!vis.includes(a[i]) && !q.includes(a[i])){
                    //checks for unvisted(res) yet not added to q vertices
                    q.push(a[i])
                }
            }
            
        }
        
        return res
    }
    bfs(s){
        let q=[], res=[],i=0
        let vis =new Set()
        if(!this.adjlist[s]) return null
        q.push(s)
        while(i<q.length){
            let t = q[i]
            res.push(t)
            vis.add(t)
            
            for(let edgs of this.adjlist[t]){
                if(!vis.has(edgs) && !q.includes(edgs)){
                    q.push(edgs)
                }
            }
            i++
        }
        
        
        return res
    }
    dfs1(s){
        if(!this.adjlist[s])return null 
        let stack=[],res=[]
        let vis = new Set()
        stack.push(s)
        while(stack.length){
            let t = stack.pop()
            if(!vis.has(t)){
                vis.add(t)
                res.push(t)
            }
            
            for(let i of this.adjlist[t]){
                if(!vis.has(i)){
                    stack.push(i) 
                }
            }
        }
        
        return res
    }
    
    dfs(node){
       if(!this.adjlist[node])return null
       let stack =[],res=[]
       let vis = new Set()
       stack.push(node)
       
       while(stack.length){
           let t = stack[stack.length-1]
           if(!vis.has(t)){
               vis.add(t)
               res.push(t)
               console.log(t)
           }
           
           
           let addedNewVx = false
           for(let i of this.adjlist[t]){
               if(!vis.has(i) ){
                   stack.push(i)
                   addedNewVx =true   
                   break
               }
           }
           
           if(!addedNewVx){
               stack.pop()
           }
       }
       
       return res.length!==0
    }
    
    recDfs(node,vis = new Set(),res=[]){
        if(vis.has(node))return
        
        vis.add(node)
        res.push(node)
        
        for(let i of this.adjlist[node]){
            if(!vis.has(i)){
                this.recDfs(i,vis,res)
            }
        }
        
        return res
        
    }
    
    
}

const g1 = new Graph()
 
g.addVertex(0)
g.addVertex(1)
g.addVertex(2)
g.addVertex(3)
g.addVertex(4)
g.addVertex(5)
g.addVertex(6)
g.Addedges(1,0) 
g.Addedges(1,2) 
g.Addedges(1,3) 
g.Addedges(3,2) 
g.Addedges(3,0) 
g.Addedges(4,3) 
g.Addedges(4,2) 
g.Addedges(4,6)  
g.Addedges(1,6)  
g.Addedges(5,1) 
g.Addedges(5,2) 
 
console.log(g) 

console.log(g.bfs(0))
console.log(g.recDfs(1))






// ===========================================================================================

class graph{
    
    addedgNonweighted(v1,v2){
        if( this.list[v1] && this.list[v1]){
            if(!this.list[v1].includes(v2))this.list[v1].push(v2)
            if(!this.list[v2].includes(v1))this.list[v2].push(v1)
            return true
        }
        return false
        
    }
    removeEdgNonWeigh(v1,v2){
        if(this.list[v1] && this.list[v2]){
            this.list[v1] = this.list[v1].filter(v=>v!==v2)
            this.list[v2] = this.list[v2].filter(v=>v!==v1)
            
            return true
        }
        return false
    }
    removeVx1(v){
        if(this.list[v]){
            for(let e of this.list[v]){
                this.removeEdg(v,e)
            }
            delete this.list[v]
            return true
        }
    } 
    removeVxNonweight(v){
        if(this.list[v]){
            for(let e of this.list[v]){
                this.list[e] = this.list[e].filter(x=>x!==v)
            }
            delete this.list[v]
            return true
        }
        return false
    }
    
    constructor(){
        this.list={}
    }
    advx(v){
        if(!this.list[v]){
            this.list[v]=[]
        }
        return true
    }
    
    
    addedg(v1,v2,w){
        if( this.list[v1] && this.list[v2]){
            this.list[v1].push({node:v2,w:w})
            this.list[v2].push({node:v1,w:w})
            return true
        }
        return false
        
    }
    removeEdg(v1,v2){
        if(this.list[v1] && this.list[v2]){
            this.list[v1] = this.list[v1].filter(v=>v.node!==v2)
            this.list[v2] = this.list[v2].filter(v=>v.node!==v1)
            
            return true
        }
        return false
    }
    removeVx(v){
        if(this.list[v]){
            for(let e of this.list[v]){
                this.list[e.node] = this.list[e.node].filter(x=>x.node!==v)
            }
            delete this.list[v]
            return true
        }
        return false
    }
    
    
    bfs(s){
        if(!this.list[s])return false
        let q=[],res=[],i=0
        let vis= new Set()
        q.push(s)
        while(i<q.length){
            let t =q[i]
            res.push(t)
            vis.add(t)
            
            for(let e of this.list[t]){
                if(!vis.has(e.node) && !q.includes(e.node)){
                    q.push(e.node)
                }
            }
            i++
        }
        
        return res
    }
    dfs(s){
        if(!this.list[s])return null
        let stack=[],res=[]
        let vis= new Set()
        stack.push(s)
        
        while(stack.length){
            let t = stack[stack.length-1]
            if(!vis.has(t)){
                vis.add(t)
                res.push(t)
            }
            
            let vxflag = false
            for(let i of this.list[t]){
                if(!vis.has(i.node)){
                    stack.push(i.node)
                    vxflag =true
                    break
                }
            }
            
            if(!vxflag){
                stack.pop()
            }
        }
    }
    dfsR(node,vis=new Set(),res=[]){
        if(!vis.has(node))return  
        vis.add(node)
        res.push(node)
        
        for(let i of this.list[node]){
            if(!vis.has(i.node)){
                this.dfsR(i.node,vis,res)
            }
        }
        
        return res
        
    }
}

const g = new graph()
g.advx('A')
g.advx('B')
g.advx('C')
g.advx('D')
g.addedg('A','B',3)
g.addedg('C','A',4)
g.addedg('D','B',2)
g.addedg('C','D',3)
console.log(...Object.values(g))  
// console.log(g.dfsR('A'))  