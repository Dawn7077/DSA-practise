class Node{
    constructor(v){
        this.next  = {} 
        this.prefix =0
        this.eow =0
    }
}

class Trie{
    constructor(){
        this.root = new Node() 
    }
    insert(word){
         let curr = this.root
         
        for(let c of word){
            if(!curr.next[c]){
                curr.next[c] = new Node()
            }
            curr = curr.next[c]
            curr.prefix += 1
        }
        curr.eow += 1
        
    }
    
    search(w){
        let curr = this.root
        for(let c of w){
            if(!curr.next[c])return false
            
            curr = curr.next[c]
        }
        return curr.eow !== 0
    }
    startsWith(w){
        let curr = this.root
        for(let c of w){
            if(!curr.next[c])return false
            curr =curr.next[c]
        }
        
        return true
    } 
    countWords(w){
        let curr = this.root
        for (let c of w ){
            if(!curr.next[c]) return false
            curr = curr.next[c]
        }
        return curr.eow
    }
    countPrefix(w){
        let curr= this.root
        
        for(let c of w){
            if(!curr.next[c]){
                return false
            }
            curr = curr.next[c]
        }
        
        return curr.prefix
    }
    
    delete(w){
        if(!this.search(w))return false
        
        let curr = this.root 
        let stack=[]
         
        for(let c of w){
            stack.push([curr,c])
            curr = curr.next[c]
            curr.prefix--
        }
        curr.eow-- 
        
        while(stack.length){ 
            let [prev,c] = stack.pop()
            let child = prev.next[c]
            if(child.prefix===0 && child.eow===0 && Object.keys(child.next).length===0){ // i have a doubt wont the nextxhild obj have keys letter(a-z) along with prefix eow -> because a node{} will have 3 keys next, prefix , eow  and in the next we have key with letters next{t:{},h{},e:{}} and those individual letter nodes lets say h{} will have properties h:{next,prefix,eow}  therefore we are checking the length of next to to check i fthere are any char left
                delete prev.next[c]
            }else{
                break
            }
        }
        
        
        return true
        
    }
    
    auto(pre){
        let curr = this.root
        let res =[]
        
        for(let c of pre){
            if(!curr.next[c])return []
            curr = curr.next[c]
        }
        
        const dfs = (node,word)=>{
            if(node.eow>0){
                let i=0
                while(i<node.eow){
                    res.push(pre+word)
                    i++
                }
            }
            
            for(let char in node.next){
                dfs(node.next[char], word+char)
            }
        }
        
        
        dfs(curr,'')// start at prefix end
        
        return res
    }
    
    autocomplete(pre){
        let curr = this.root
        let res =[]
        
        for(let c of pre){
            if(!curr.next[c])return []
            curr = curr.next[c]
        }
        
        let stack =[[curr,'']]
        while(stack.length){
            let [node,w] = stack.pop()
            
            if(node.eow>0){
                let i=0
                while(i<node.eow){
                    res.push(pre+w)
                    i++
                }
            }
            
            for(let c in node.next){
                stack.push([node.next[c],w+c])
            }
            
        }
        
        return res
    }
    
  
    
}
const t  = new Trie()
console.log(t); 
t.insert('there')
t.insert('their')
t.insert('there') 
t.insert('then') 
console.log(t.search('there'))
console.log(t.countWords('there')) 
console.log(t.countPrefix('the')) 
console.log(t.delete('there'))  
console.log(t.countWords('there')) 
console.log(t.autocomplete('the')) 
 
 