class Node{
    constructor(v){
        this.val = v
        this.next = null
    }
}
//queue - fifo 1,(first),2,3,4,5(last)  exit<=entry
//queue rules
//if(length===0)first & last = null
//if(length===1)first === last
//if(length>1)first  !== last
class queue{
    constructor(v){
        const que = new Node(v)
        this.first = que
        this.last = que
        this.length =1
    }
    enque(v){
        const newQ = new Node(v)
        if(this.length===0){
            this.first = newQ
            this.last = newQ 
        }else{ // setting next only for elements after 1st 
            this.last.next = newQ
            this.last = newQ
        }
        this.length++ 
        return this
    }
                
    deque(){
        if(this.length<=0)return null
        let temp = this.first 
        this.first = this.first.next
        this.length--
        if(this.length===0) this.last = null
        temp.next = null
        return temp
    }
    get(){
        if(this.length<=0)return null
        let list = {},i=1
        let temp = this.first
        while(temp){
            
            list[`que${i}`] = temp.val
            temp = temp.next
            i++
        } 
        return list 
    }
    getlast(){
        return {F:this.first,L:this.last}
    }
    lifo(){
        if(this.length === 0) return null
        let temp = this.first
        let prev =null
        while(temp.next){
            prev = temp
            temp =temp.next
        }
        if(prev){
            prev.next = null 
            this.last = prev        
        }else{// for length==1 edge case
            this.first = null
            this.last = null
        }
        return temp 
    }
    
   
    reverse(){
        let last = this.lifo() //gets the last element and removed from list
        // let next = 
        last.next = this.first
        this.first= last
        console.log(this.get())
        
        if(this.length<=0)return null
        let temp = this.first 
        this.first = this.first.next
        this.length--
        if(this.length===0) this.last = null
        temp.next = null
        return temp
    }
    
    stackdeq(){
        if(this.length===0) return null
        
        for(let i=0; i<this.length-1; i++){
            let x = this.deque().val
            console.log(`step${i}=>${x}`)
            this.enque(x)
        }
         return this.deque() 
    }
    
    c(){
        for(let i=0;i<this.length-1;i++){
            this.enque(this.deque().val)
            // remove and add 1 to last i.e => 2,3,4,5,1
            // and again the next elm remove & add 2 to last i.e=>3,4,5,1,2
        }
        // and remove the last element (n.length-1) without adding it back
        return this.deque()
    }
    
}

const myque = new queue(1)
myque.enque(2)
myque.enque(3)
myque.enque(4)
myque.enque(5)
myque.enque(6)
console.log(myque.get())
// myque.deque()
// console.log(myque.get())
// console.log(myque.getlast())
myque.c()
console.log(myque.get())



 class hash{
     constructor(s){
         this.arr = new Array(s)
         this.size = s
     }
     hashfun(key){
         let count =0
         for(let i=0;i<key.length;i++){
             count+=key.charCodeAt(i)
         }
         return count % this.size
     }
     
     set(k,v){
         const ind = this.hashfun(k)
         if(!this.arr[ind]){
             this.arr[ind]=[]
         }
         
         for(let pair of this.arr[ind]){
             if(pair[0]===k){
                 pair[1]=v
             }
         }
         
         this.arr[ind].push([k,v])
          
          if(this.loadfactor()>0.75) { 
                console.log(this.loadfactor())
              this.rehash()}
     }
     
     get(k){
         const ind = this.hashfun(k)
         if(!this.arr[ind])return undefined
         let bucket = this.arr[ind]
         for(let p of bucket){
             if(p[0]===k){
                 return p
             }
         }
         
         return undefined
     }
     
     remove(k){
         const ind = this.hashfun(k)
         if(!this.arr[ind])return undefined
         let p = this.arr[ind]
         for(let i=0; i<this.arr[ind].length;i++){
             if(p[i][0]===k){
                 return this.arr[ind].splice(i,1)
                 
             }
         }
         
         return undefined
     }
     
     disp(){
         if(this.arr.length===0)return undefined
         
         for(let i=0;i<this.arr.length;i++){
             if(this.arr[i]){
                 this.arr[i].forEach(x=>console.log(`${i}p =>[${x}]`))
             }
         }
     }
     
     loadfactor(){
         let count=0
         for(let i=0;i<this.arr.length;i++){ 
             if(this.arr[i])count+=  this.arr[i].length           
         }
         return count/this.size
     }
     
     rehash(){
         let oldarr = this.arr
        //  this.size *=2
         this.arr = new Array(this.size*2)
         
        //  for(let b of oldarr){
        //      if(b){
        //          for(let [k,v] of b)
        //             this.set(k,v)
        //      }
        //  }
        
        for(let i=0;i< oldarr.length;i++){
            if(oldarr[i]){
                if(!this.arr[i]) {
                         this.arr[i]=[]
                    } 
                for(let j=0;j<oldarr[i].length;j++){ 
                    this.arr[i].push(oldarr[i][j])
                }
            }
        }
         
         console.log('rehashed')
         return
     }
 }
 
 const myhash =new hash(5)
 myhash.set('a',1)
 myhash.set('b',2)
 myhash.set('c',3)
  myhash.disp()
  console.log(myhash.loadfactor())
 myhash.set('d',3)
 myhash.set('e',3)
 myhash.remove('c')
  myhash.disp()
  console.log(myhash.loadfactor())


  function bubble(a){
    // [4,2,3,1,6,5]
    for(let i=0;i<a.length;i++){
        for(let j=0;j<a.length-1-i;j++){
            if(a[j+1]<a[j] ){
                let t=a[j]
                a[j]=a[j+1]
                a[j+1]=t 
            }
        }
         
        console.log(i,a)
         
    }
    return a 
} 
function select(a){
    console.log(a)
    for(let i=0;i<a.length;i++){
        let m= i
        for(let j=1+i;j<a.length;j++){
            if(a[m]>a[j]){
                let t= a[m]
                a[m]=a[j]
                a[j]=t
            }
        }
        console.log(i,a)
    }
    
    return a
} 
function inserta(a){
    for(let i=1;i<a.length;i++){
        let j=i-1
        let k =a[i]
        while(j>=0 && a[j]>k){
            a[j+1]=a[j]
            j--
        }
        a[j+1]=k
    }
    return a
}
function quick(a){
    if(a.length<=1)return a
    let pvt=a[0]
    let l=[],r=[]
    for(let i=1;i<a.length;i++){
        if(a[i]< pvt){
            l.push(a[i])
        }else{
            r.push(a[i])
        }
    }
    return [...quick(l),pvt,...quick(r)]
}
function merge(l,r){
    let res=[]
    let i=0,j=0
    while(i<l.length && j<r.length){
        if(l[i]<r[j]){
            res.push(l[i])
            i++
        }else{
            res.push(r[j])
            j++
        }
    }
    if(i<l.length ) res.push(...l.slice(i))
    if(j<r.length ) res.push(...r.slice(j))
    console.log(l,r,'||====>',res)
    return res
}
function sortmer(a){
    if(a.length<=1)return a
    let mid = Math.floor(a.length/2)
    let l=a.slice(0,mid)
    let r=a.slice(mid)
    
    return merge(sortmer(l),sortmer(r))
}

function binary(a,k){
    a=sortmer(a)
    console.log(a)
    let l=0,h=a.length-1
    while(l<=h){
        let mid=Math.floor((l+h)/2)
        if(a[mid]===k)return [mid,a[mid]]
        else if(k<a[mid]){
            h=mid-1
        }else{
            l=mid+1
        }
    }
    return null
}

function binaryrotated(a,k){ 
    let l=0,h=a.length-1
    while(l<=h){
        let mid = Math.floor((l+h)/2)
        if(k===a[mid])return [true,a[mid]]
        if(a[l]<=a[mid]){ //sorted or not
            if(k>=a[l] && k<a[mid]){ // is k here in this range of l<=to ->mid 
                h=mid-1
            }else{
                l=mid+1
            }
        }else{
            if(k>a[mid] && k<=a[h]){// is k here in this range of mid<-to =>h 
                l=mid+1
            }else{
                h=mid-1
            }
        }
        
    }
    
    return false
    
    
}
function binaryMin(a){
    let l=0,h=a.length-1
    while(l<h){
        let mid = Math.floor((l+h)/2)
        if(a[mid] > a[h]){
            l=mid+1
        }else{
            h=mid
        }
    }
    return a[l]
}


console.log(binaryMin([3,4,5,6,7,1,2 ]))


function rotate(a,k){
    if(0===a.length)return a
    let n=a.length
    k=k%n
    return[...a.slice(n-k),...a.slice(0,n-k)]
}
console.log(rotate([1,2,3,4,5,6],20))




class Node{
    constructor(v){
        this.val =v
        this.next=null
    }
}
//lifo 12345<- => 5 is poped 
//fifo  1<= 1,2,3,4,5 <- 5  que exit<=entry
class stack{
    constructor(){
        this.first =null
        this.last = null
        this.length=0
    }
    push(v){
        const node = new Node(v)
        if(this.length===0){
            this.first = node
            this.last = node
            
        }
        else{
            this.last.next = node
            this.last = node
        }
        this.length++
    }
    pop(){
        if(this.length===0)return null
        let temp = this.first , prev=null
        
        while(temp.next){
            prev=temp
            temp=temp.next
        }
        
        if(prev){
            prev.next=null
            this.last = prev
        }else{
            this.first=null
            this.last=null
        }
         
        this.length--
        return temp.val
    }
    get(){
        if(this.length===0)return null
        let list={},i=1
        let temp=this.first
        while(temp){
            list[`${i}node`]=temp.val
            temp=temp.next
            i++
        }
        return list
    }
    
    quePop(){
        let tempStack= new stack()
        while (this.length>1){
            tempStack.push(this.pop())
        }
        let t = this.pop()
        while(tempStack.length>0){
            this.push(tempStack.pop())
        }
        
        return t
    }
}

const mystack = new stack()
console.log(mystack)
mystack.push(1)
mystack.push(2)
mystack.push(3)
mystack.push(4)
console.log(mystack.get()) 



// let tempStack = new stack()
// while(mystack.length>1){
//     tempStack.push(mystack.pop())
// }
// console.log(mystack.pop())
// while(tempStack.length>0){
//     mystack.push(tempStack.pop())
// } 
// console.log(mystack.get()) 
console.log(mystack.quePop()) 
console.log(mystack.get()) 
// ===========================
let a =[1,2,3,4,5],b=[] 
let n=a.length
// for(let i=0;i<n-1;i++){
while(a.length>1){
    b.push(a.pop())
} 
console.log(a.pop())
while(b.length>0){
    a.push(b.pop())
}
console.log(a)



 class Stack {
     constructor(){
         this.obj={}
         this.length=0
         this.min=Infinity
     }
     push(v){
        if(this.min>v)this.min=v
         this.obj[this.length]=v
         this.length++
         return
     }
     pop(){
         if(this.length===0)return undefined
         let t = this.obj[this.length-1]
         delete this.obj[this.length-1]
         this.length--
         return t
     }
     get(){
         return this.obj
     }
     peek(){
         if(this.length===0)return undefined
         return this.obj[this.length-1]
     }
     isEmpty(){ 
         if(this.length===0)return true
         return false
     }
     size(){
         return this.length
     }
 }
 
 const stack = new Stack()
 stack.push(10)
 stack.push(20)
 stack.push(30)
 stack.push(40)
 console.log(stack.get())
 console.log(stack.pop()) 
 console.log(stack.size()) 


  let s =[1,2,3,4,5,6]
 let stackreverse=(a)=>{
     let c=[]
    while(a.length>0){
        c.push(a.pop())
    }
    return c
 }
 
 let stackreverseRecur= (a,t=[])=>{
     if(a.length===0)return t
     let ele = a.pop()
     t.push(ele)
     console.log(a,ele,t)
     return stackreverseRecur(a, t )
 }
console.log(stackreverseRecur(s));

 let c = (a,l=0)=>{
     if(l===a.length/2)return a
     let t=a[a.length-1-l]
     a[a.length-1-l]=a[l]
     a[l]=t
     
     return c(a,l+=1)
 }
 
console.log(c(s));

 class Stack {
     constructor(){
         this.obj={}
         this.length=0
     }
     push(v){
         this.obj[this.length]=v
         this.length++
         return
     }
     pop(){
         if(this.length===0)return undefined
         let t = this.obj[this.length-1]
         delete this.obj[this.length-1]
         this.length--
         return t
     }
     get(){
         return this.obj
     }
     peek(){
         if(this.length===0)return undefined
         return this.obj[this.length-1]
     }
     isEmpty(){ 
         if(this.length===0)return true
         return false
     }
     size(){
         return this.length
     }
 }
 class queue {
     constructor(){
         this.obj={}
         this.length=0 
     }
     push(v){
         this.obj[this.length]=v
         this.length++ 
         return this
     }
     pop(){
         if(this.length===0)return null
        let t = this.obj[0]
        let i=0
        while(i<this.length){
            this.obj[i]=this.obj[i+1]
            i++
        }
        delete this.obj[this.length-1]
        this.length--
        return t
     }
     get(){
         if(this.length===0)return null
         return this.obj
     }
     size(){
         return this.length
     }
     isEmpty(){ 
         if(this.length===0)return true
         return false
     }
 }
 
 
 const stack = new queue()
 stack.push(10)
 stack.push(20)
 stack.push(30)
 stack.push(40)
 console.log(stack.get())
 console.log(stack.pop()) 
 console.log(stack.push(50)) 
 console.log(stack.get())

 