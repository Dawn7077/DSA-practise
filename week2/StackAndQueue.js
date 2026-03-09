
class Node{
    constructor(v){
        this.val = v
        this.next = null
    }
}

class Stack {
    constructor(v){
        const newNode = new Node(v)
        this.first = newNode
        this.length =1 
    }
    get(){
        if(!this.first) return {}
        let stack ={}
        let temp = this.first
        let i=1
        while(temp){
            stack[`node${i}`]=[temp.val,temp.next]
            temp = temp.next 
            i++
        }
        
        return stack
    }
    push(v){
        const newNode = new Node(v)
        if(this.length===0){
            this.first = newNode
            this.length=1
            return this
        }
        
        newNode.next = this.first
        this.first = newNode
        this.length++
        return this
    }
    
    pop(){
        if(!this.first)return undefined
        let temp = this.first
        this.first = temp.next 
        temp.next = null
        this.length--
        return temp
    }
    
    
}

const myStack = new Stack(1)
myStack.push(2)
myStack.push(3)
myStack.push(4) 
console.log(myStack.get() )
console.log('Deleted:',myStack.pop())
console.log(myStack.get() )




class Node{
    constructor(v){
        this.val = v
        this.next = null
    }
}
class Queue {
    constructor(v){
        const node = new Node(v)
        this.first = node
        this.last = node
        this.length= 1
        return this
    }
   //n1- n2- n3-null  
    enqueue(v){
        const newNode = new Node(v) 
        if(this.length===0){
            this.first = newNode
            this.last = newNode
            this.length++
            return this
        }
        this.last.next = newNode
        this.last = newNode
        this.length++
        return this
    }
    
    dequeue(){
        if(this.length===0)return undefined
        
        let temp = this.first
        if(this.length ===1) {
            this.first=null
            this.last=null 
        }
        
        this.first= temp.next
        temp.next = null
        return temp
    }
    
    get(){
        let que={}
        let temp = this.first,i=1
        while(temp){
            que[`que${i}`]=temp.val
            temp= temp.next
            i++
        }
        return que
    }
    lastQue(){
        let temp = this.first,node=null,prev
        while(temp){
            prev=node
            node = temp
            temp = temp.next
        }
        // return this.last
        return {last:node,prev}
    }
    minV(){
        let temp=this.first
        let m = temp.val , mNode=null,i=1,p
        while(temp){
            if(m>temp.val){
                m = temp.val
                mNode=temp
                p=i
            }
            temp= temp.next
            i++
        }
        return (mNode)?{minimum:m,QuePos:p,node:mNode}:null
    }
    
    maxV(){
        let temp=this.first
        let m = temp.val , mNode=null,i=1,p
        while(temp){
            if(m<temp.val){
                m = temp.val
                mNode=temp
                p=i
            }
            temp= temp.next
            i++
        }
        return (mNode)?{maximum:m,QuePos:p,node:mNode}:null
    }
    
    
    
    
    
}
// my queue direction <--+
//              <-exit           entry<+
//                  n1<-n2<-n3<-n4<-n5
// dequing(remove from first)       enqueing(adding to last)
const Que = new Queue(9)
Que.enqueue(2)
Que.enqueue(3)
Que.enqueue(5)
Que.enqueue(15)
console.log(Que.get())
console.log(Que.minV())
console.log(Que.maxV())
// console.log(myque.dequeue())
// console.log(myque.get())



const isValidParenthesis = (s)=>{
    const stack = []
    
    const brackets = {
        '{':'}',
        '[':']',
        '(':')',
    }
    
    for(let c of s){
        if(brackets[c]){
            stack.push(c)
        }else{
            const top = stack.pop()
            
            if(!top || brackets[top]!== c){
                return false
            }
        }
    }
    
    return stack.length ===0 
    
}

console.log(isValidParenthesis('(){}[]')) //output-true
console.log(isValidParenthesis('([)]')) //output-false
console.log(isValidParenthesis('()')) //output-true
console.log(isValidParenthesis('(')) //output-false

const isValidPattern = (s)=>{
    const stack = [] 
    
    for(let c of s){
         if(c === c.toLowerCase()){
             stack.push(c)
         }else{
             const top = stack.pop()
             if(!top || top.toUpperCase() !== c){
                 return false
             }
         }
    }
    
    return [stack.length ===0 ,s]
    
}

console.log(isValidPattern('aAbBcC')) //output-true
console.log(isValidPattern('abBcC ')) //output-false
console.log(isValidPattern('abcCBA')) //output-true
console.log(isValidPattern('aabBAa')) //output-false

// stack-LiFo
function reverseStr(s){
    const stack = []
    let r=''
    for(let c of s){
        stack.push(c)
        
    }
    while(stack.length>0){
        r+= stack.pop()
    }
    
    return r
}

console.log(reverseStr('hi there')) // output-> ereht ih





// ------------------------------------

// Sort a stack using a temporary stack
// -> <- 5,4,3,2,1- first element
// use two stack bucket and a temp holder
//pop from orig stack and put in tempStack and 
//if the val is greater in tempstack put back val to og stack and push the temp val to temp stack

class Node{
    constructor(v){
        this.val = v
        this.next = null 
    }
}
class Stack{
    constructor(v){
        const node = new Node(v)
        this.first = node
        this.length =1
    }
    //3-first -entry and exit
    //3   | next
    //2   V 
    //1 -last
    push(v){
        const node = new Node(v) 
        node.next = this.first   //point backeward to prev from first <- next
        this.first = node
        this.length ++
        
        return this
    }
    peek(){
        return this.first 
    } 
    get(){
        let list ={}
        let temp = this.first,i=1
        while(temp){
            list[`node${i}`]= temp.val
            i++
            temp = temp.next
        }
        return list
    }
    pop(){
        if(this.length===0 || !this.first) return null
        let temp =this.first
        this.first = this.first.next
        this.length--
        temp.next =null 
        return temp
    }
    //s-3214 t-23 a-1
    sort( ){
        if(this.length===0 ) return new Stack(null)
        let tempStack = new Stack(this.pop().val)
        
        while(this.length>0){
            let temp = this.pop().val
            while(tempStack.length>0 && tempStack.first.val > temp){
                this.push(tempStack.pop().val)
            }
            
            tempStack.push(temp)
        }
        return tempStack
    }
}

let mystackList = new Stack(1)
mystackList.push(2)
mystackList.push(3)
mystackList.push(4)
console.log(mystackList.get())
console.log(mystack.pop())
let a = mmystackList.sort(mystackList)
mystackList=mystackList.sort(mystackList)
console.log(a)
console.log(mystackList )


//stack=[1,2,3]<-> entry and exit at same point LIFO
class Stack{
    constructor(v){
        const newNode = new Node(v)
        this.first = newNode
        this.length =1
        this.min = this.first.val
    }
    push(v){
        const newNode = new Node(v)
        newNode.next = this.first
        this.first = newNode
        this.min = Math.min(this.min,newNode.val)
        this.length ++
        
        return this
    }
    
    pop(){
        let temp = this.first
        this.first = this.first.next
        temp.next = null
        this.length--
        return temp
    }
    get(){
        let list={},i=1
        let temp = this.first
        while(temp){
            list[`node${i}`]= temp.val
            temp= temp.next
            i++
        }
        
        return list
    }
    minV(){
        return this.min
    }
}

class StackArr{ 
    constructor(v){
        this.arr = [] 
        if(v!==undefined)this.arr.push(v)
    }
    push(v){
        if(v===undefined)return
        this.arr.push(v)
        return this  // what do you mean by 'allow chaining'-> we can do mystack.push(20).push(30).push(40)
    }
    pop(){
        if(this.arr.length===0)return null
        return this.arr.pop() 
    }
    peek(){
        if(this.arr.length===0)return null
        return this.arr[this.arr.length-1]
    }
    
    get(){
        return[...this.arr]
    }
}

const mystack = new StackArr(10)
mystack.push(20)
mystack.push(30)
mystack.push(9)
mystack.push(40)
console.log(mystack.get())
console.log(mystack.pop())
console.log(mystack.peek())
// console.log(mystack.minV())


//Queue  entry-> [3,2,1]-> exit
//                l   f
class Queue{
    constructor(v){
        const newNode = new Node(v)
        this.first = newNode
        this.last = newNode
        this.length=1
        return this
    }
    enqueue(v){//unshift add to start
        const node =  new Node(v)
        if(this.length===0){
            this.first= node
            this.last = node
            this.length ++
            return this
        }
        
        this.last.next = node
        this.last = node
        this.length ++
        return this
    }
    
    dequeue(){
        if(this.length===0)return undefined
        
        let temp = this.first
        if(this.length===1){
            this.first=null
            this.last=null
        }else{
        this.first = this.first.next 
        }
        this.length--
        temp.next=null 
        return temp
    }
            
        
    
    get(){ 
        if(this.length===0)return null
        let listQ={},i=1
        let temp =this.first
        while(temp){
            listQ[`Queue${i}-`]=temp.val
            temp= temp.next
            i++
        }
        return listQ
    }
    peek(){
        if(this.length===0)return null
        return this.last
    }
    
}

class QueueArr{
    constructor(v){
        this.arr = []
        if(v!== undefined)this.arr.push(v)
        
        return
    }
    
    push(v){
        if(v=== undefined) return
        this.arr.push(v)
        return this
    }
    shift(){
        if(this.arr.length===0)return null
        return this.arr.shift()
    }
    peek(){
        if(this.arr.length===0)return null
        return this.arr[0]
    }
    get(){
        if(this.arr.length===0)return null
        return [...this.arr]
    }
}




const myque = new QueueArr(10)
myque.push(20)
myque.push(30)
console.log(myque.get())
myque.push(40)
myque.shift()
console.log(myque.get()) 
 
// const myque = new Queue(10)
// myque.enqueue(20)
// myque.enqueue(30)
// console.log(myque.get())
// myque.enqueue(40)
// myque.dequeue()
// console.log(myque.get()) 