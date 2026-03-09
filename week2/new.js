
class Node{
    constructor(v,p){
        this.val = v
        this.priority=p
        this.next = null
    }
}
class Queue {
    constructor(){ 
        this.first = null
        this.last = null
        this.length= 0 
    }  
    push(v,p){
        const newNode = new Node(v,p) 
        if(!this.first){ //if no node add 
            this.first = newNode 
        }else if(this.first.priority > p){ // add to the begininng if p< this.first.p
            newNode.next = this.first
            this.first = newNode
        }else{ // insert in the middle or last based on priority
            let current = this.first
            while(current.next && current.next.priority < p){//check if there is next node and has priority < p
                current =current.next
            }
            newNode.next = current.next
            current.next = newNode
        }  
        this.length++
        return this
    }
    pop(){
        if(this.length===0)return undefined
        let temp = this.first
        this.first = this.first.next
        temp.next =null 
        this.length--
        return temp
        
    }
    disp(){
        let list=[]
        let temp = this.first
        while(temp){
            list.push({
                val:temp.val,
                priority:temp.priority
            })
            temp = temp.next
        }
        return list
    }
    peek(){
        return this.first.val
    }
   
    
    
    
    
    
}

class pQueue{
    constructor(){
        this.arr = []
    }
    push(val,priority){
        this.arr.push({val,priority})
        this.arr.sort((a,b)=>a.priority-b.priority)
    }
    shift(){
        return this.arr.shift()
    }
    peek(){
        return this.arr[0]
    }
    disp(){
        return this.arr
    }
}

const q = new Queue()
q.push(10,3)
q.push(20,2)
q.push(30,5)
q.push(40,1)
console.log(q.disp()) 



function merge(l,r){
    console.log(l,r)
     let i=0,j=0
     let res=[]
     while(i<l.length && j<r.length){
         if(l[i]<r[j]){
             res.push(l[i])
             i++
         }else{
             res.push(r[j])
             j++
         }
     }
     if(i<l.length)res.push(...l.slice(i))
     if(j<r.length)res.push(...r.slice(j)) 
        console.log('=>',res)
     return res
 }
 function sortmer(a){
     if(a.length===1)return a 
     let mid = Math.floor(a.length/2)
     let l= a.slice(0,mid)
     let r= a.slice( mid)
     return merge(sortmer(l),sortmer(r))
 }
 console.log(sortmer([4,3,6,2,7,1,5]))

 function longestWord(s){
    let word = []
    let cw =''
    for(let i=0;i<s.length;i++){ 
        if(s[i]!==' '){
            cw+=s[i]
        }else{
            word.push(cw)
            cw=''
        }
    }
    let r = word.reduce((w,x)=>{
        if(w.length<x.length){ 
                return x
            }
        return w
    },'' )
    word.sort((a,b)=>b.length-a.length)
    // return r
    return word[2]
}
// console.log(longest("JavaScript is a very powerful programming language"))
let quick = function(a){
    if(a.length<=1)return a
    let pvt=a[0]
    let l=[],h=[]
    for(let i=1;i<a.length;i++){
        if(a[i]<pvt){
            l.push(a[i])
        }else{
            h.push(a[i])
        }
    }
    console.log(l,h)
    return [...quick(l),pvt,...quick(h)]
}
console.log(quick([4,5,2,6,7,1,9,8,3]))



// Implement Queue using 1 Stack (recursion allowed)
// Implement Queue using 2 Stacks
class stack{
    constructor (){
        this.arr =[]
        this.len =0
    }
    push(v){
        this.arr[this.len]=v
        this.len++
        return
    }
    pop(){
        if(this.len===0)return null
        let t = this.arr[--this.len]
        this.arr.length = this.arr.length-1
        return t
    }
    get(){
        return this.arr
    }
    size(){
        return this.len
    }
    qpop(){ //also uses 2 stacks and answer 2 question
        let temp=[]
        while(this.arr.length>1){
            temp.push(this.arr.pop())
        }
        let t = this.arr.pop()
        while(temp.length>0){
            this.arr.push(temp.pop())
        }
        this.len--
        return t
    }
    rqpop(){
        if(this.arr.length===0)return undefined
        if(this.arr.length===1){
            this.len--
            return this.arr.pop()
        }
        
        let prev = this.arr.pop()
        let first = this.rqpop()
        this.arr.push(prev)
        return first
    }
     
}

let m = new stack()
m.push(10)
m.push(20)
m.push(30)
console.log(m.get())
console.log(m.qpop())
console.log(m.get())
console.log(m.size())
console.log(m.get())