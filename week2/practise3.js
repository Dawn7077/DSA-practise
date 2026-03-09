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
    isEmpty(){
        return this.arr.length===0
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
    
    //  Reverse a Queue using Stack
    reverQs(){
        let t = []
        while(this.arr.length>0){
            t.push(this.arr.pop())
        }
        this.arr = t
        return this.arr
    }
    //1 ,2, 3 
    
    // Reverse a Stack using Recursion only (no extra stack)
    recurSwapQ(i=0){
        let mid = Math.floor(this.arr.length/2)
        let n=this.arr.length-1
        if(i>=n-i)return   
        let t = this.arr[i] 
        this.arr[i] = this.arr[n-i]
        this.arr[n-i] = t
        this.recurRevQ(i+1)
         
        return this.arr 
    }
    
    recur(){
        if(this.isEmpty()){
            return
        }
        let top = this.arr.pop()
        this.recur()
        this.insert(top)
    }
    insert(v){
        if(this.isEmpty()){
            this.arr.push(v)
            return
        }
        let top = this.arr.pop()
        this.insert(v)
        this.arr.push(top)
    }
    
    // Reverse a Stack using Iteration
    reverIter(){
        
    }
}

let m = new stack()
m.push(10)
m.push(20)
m.push(30)
console.log(m.recur())
// console.log(m.qpop())
console.log(m.get())    


// Sort a Stack using one temporary Stack
let a  = [3,5,1,4,2] 
let tempSort = (a)=>{
    console.log(a,'\n')
    let t=[]  
    while(a.length>0){
        let tmp = a.pop()
        console.log(tmp)
        while(t.length>0 && t[t.length-1] > tmp ){
            a.push(t.pop())
        }
        t.push(tmp)
        console.log(t,' = ',a)
    }
    // t now contains all elements in sorted order (smallest on top)
    // t is always sorted so if a middle v like 3 come to t=[1,2,4,5]
    // we are just moving the sorted part to a[] till 3(already popped from a) is placed in t[] and we get the reverse of t in a[] as we pop back to a from t 
    while(t.length>0){
        a.push(t.pop())
    }
    return a
    
}
console.log(tempSort(a))



// Find first non-repeating character in a string — "swiss" → 'w'
// Find least occurred character in a string
let r = (s)=>{
    let m={}
    for(let i of s){
        if(!m[i])m[i]=1
        else{
            m[i]=m[i]+1
        }
    }
    let min = s[0]
    for(let i of s){
        // if(m[min]>m[i]){
        //     min =i
        // }
        // if(m[i]===1)return [i,m[i]]
    }
    return [min,m[min]]
}

console.log(r('swisswwwiis'))


// Remove duplicates from a string using Hash Table
function Remdupli(s){
    let m={},res=''
    for(let i of s){
        if(!m[i]){
            m[i]=true
            // res.push(i)
            res+=i
        } 
    }
    
    // return res.join('')
    return res
}

console.log(Remdupli('banana'))


let ar =[3,2,5,1,4]
function quick(a,p=0){
    if(p>=a.length)p=p%a.length
    if(a.length<=1)return a
    let pvt = a[p],i=0
    let l=[],r=[]
    while(i<a.length){
        if(i===p){
            i++
            continue
        }
        if(pvt>a[i]){
            l.push(a[i])
        }else{
            r.push(a[i])
        }
        i++
    }
    
    return [...quick(l,p),pvt,...quick(r,p)]
}
console.log(quick(ar,45))


function dup(s){
    let m ={},res=''
    for(let i of s){
        if(!m[i]){
            m[i]=1
            
        }else{
            m[i]+=1
        }
        if(m[i]===1){
           res+=i 
        }
    }
    console.log(res)
}
function sets(s){
    let x = [...new Set(s)].join()
    console.log(x)
}
sets('werwerwerwerqwe')

let a1 =[1,2,3,4]
let b =[3,4,5,6]
function ar(a,b){
    let r=[],m={}
    let n=a.length+b.length
    for(let i=0;i<n;i++){
        if(i<a.length){
            let x = a[i]
            m[x]=(m[x]||0)+1
        }else{
             let x = b[i-a.length]
             m[x]= (m[x]||0)+1
        }
    }
    for(let k in m){
        if(m[k]===1)r.push(parseInt(k))
    }
    
    console.log(r)
    
}
function setAr(a,b){
    let setA = new Set(a)
    let setB = new Set(b)
    let res=[]
    
    for(let x of setA){
        if(!setB.has(x))res.push(x)
    }
    for(let x of setB){
        if(!setA.has(x))res.push(x)
    }
    console.log(res)
    
}
setAr(a1,b)



// Reverse a Queue using Stack
// Reverse a Stack using Recursion only (no extra stack)
// Reverse a Stack using Iteration
// Sort a Stack using one temporary Stack
// Sort a Stack without using any Array
class stack{
    constructor(){
        this.arr=[]
        this.len=0
    }
    push(v){
        this.arr[this.len++]=v
        return 
    }
    pop(){
        if(this.len===0)return null
        let t = this.arr[--this.len ]
        this.arr.length=this.arr.length-1
        return t
    }
    get(){
       console.log(this.arr)
       return
    }
    size(){
        return this.len
    }
    isEmpty(){
        return this.arr.length===0
    }
    qpop(){
            let t =[]
            while(this.arr.length>1){
                t.push(this.arr.pop())
            }
            this.arr.pop()
            while(t.length>0){
                this.arr.push(t.pop())
            }
            this.len--
            this.get()
            return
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
    //  Reverse a Stack using temp stack and iteration
    reser(){
        let t=[]
        while(this.arr.length>0){
            t.push(this.arr.pop())
        }
        this.arr = t
        return
    }
    // Reverse a Stack using Recursion only (no extra stack)
    rcRver(){
        if(this.isEmpty())return  
        let top = this.arr.pop()
        this.rcRver()
        this.insert(top)
    }
    insert(v){
        if(this.isEmpty()){
            this.arr.push(v)
            return
        }
        let top=this.arr.pop()
        this.insert(v)
        this.arr.push(top)
    }
    // Sort a Stack using one temporary Stack-temp[] + cur = this.arr.pop()
    sortT(){
        let t=[]
        while(this.arr.length>0){
            let cur = this.arr.pop()
            while(t.length>0 && t[t.length-1]< cur){
                this.arr.push(t.pop())
            }
            t.push(cur)
        }
        
        while(t.length>0){
            this.arr.push(t.pop())
        }
        this.get()
        return
    }
    // Sort a Stack without using any Array-recursion
    sortR(){
        if(this.arr.length===0)return
        let top = this.arr.pop()
        this.sortR()
        this.insertSort(top)
    }
    insertSort(v){
        if(this.arr.length===0 || this.arr[this.arr.length-1]<v){
            this.arr.push(v)
            return
        }
        let top = this.arr.pop() // if [1,3] v=2 top=3 arr[1] v=2
        this.insertSort(v)       // a[a.len-1]or 1<2 so a.push(2)=>[1,2] return
        this.arr.push(top)       //a.push(top//3) => [1,2,3]
    }
    
}

const m1 = new stack()
m1.push(20)
m1.push(40)
m1.push(30)   
m1.push(10)   
m1.get()
m1.sortR()
m1.get()



//priority queue
class Node{
    constructor(v,p){
        this.val = v
        this.pri = p
        this.next =null
    }
}
// 1,3,4 2
// 1,2,3, 4
class Queue{
    constructor(v,p){
        const que = new Node(v,p)
        this.first = que
        this.last = que
        this.length=1
    }
    push(v,p){
        const que = new Node(v,p)
        if(!this.first){
            this.first=que
        }else if(this.first.pri > p){
            que.next =this.first
            this.first =que
        }else{
            let temp = this.first
            while(temp.next && temp.next.pri <= p){
                temp = temp.next
            }
            if(temp.next===null)this.last=que
            que.next =temp.next
            temp.next = que
        }
        
        
        
        this.length++
        return que
    }
    
    shift(){
        if(!this.first)return null
        let temp = this.first
        this.first = this.first.next
        this.length--
        temp.next=null
        this.get()
        console.log(temp)
        return temp
    }
    
    get(){
        let list={},i=1
        let temp =this.first
        while(temp){
            list[`node${i}`]=[temp.val,temp.pri]
            i++
            temp=temp.next
        }
        console.log(list)
        return  
    }
}

class Qarr{
    constructor(){
        this.arr =[]
    }
    push(v,p){
        this.arr.push({v,p})
        this.arr.sort((a,b)=>a.p-b.p)
    }
    shift(){
        let i=0,  t =this.arr[0]
        while(i<this.arr.length){
            this.arr[i]=this.arr[i+1]
            i++
        }
        this.arr.length =this.arr.length-1
        console.log(t)
    }
    get(){
        console.log(this.arr)
        return
    }
}

const que = new Qarr(10,3)
que.push(20,2)
que.push(40,1)
que.push(30,4)
que.push(10,3)
que.get()
que.shift()
que.get()
que.push(40,5)
que.get()




// sorting practise
let a2=[7,6,3,1,2,5,4]
function insertion(a){
    //  134,2
    // 1344=>1334
    for(let i=1;i<a.length;i++){
        let j=i-1
        let t=a[i]
        while(j>=0){
            
            if(t<a[j]){
                a[j+1]=a[j] 
                j--
            }else{
                break
            }
        }
        a[j+1]=t
    }
    console.log(a)
}
function select(a){
    for(let i=0;i<a.length;i++){
        let m=i
        let j=i+1
        while(j<a.length){
            if(a[m]>a[j]){
                m=j
            }
            j++
        }
        let t = a[i]
        a[i]=a[m]
        a[m]=t
    }
    console.log(a)
}
function bubble(a){
    for(let i=0;i<a.length;i++){
        for(let j=0;j<a.length;j++){
            if(a[j]>a[j+1]){
                [a[j],a[j+1]]=[a[j+1],a[j]]
            }
        }
    }
    console.log(a)
    
}
function merge(l,r){
    let res =[]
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
    if(i<l.length)res.push(...l.slice(i))
    if(j<r.length)res.push(...r.slice(j))
    return res
}
function sort(a){
    if(a.length===1)return a 
    let mid = Math.floor(a.length/2)
    let l = a.slice(0,mid)
    let r = a.slice(mid)
    return merge(sort(l),sort(r))
} 
function quick(a,p=0){
    if(a.length<=1)return a
    p=p%a.length
    let pvt = a[p]
    let l=[],r=[]
    let i=0
    while(i<a.length){
        if(i===p){
            i++
            continue
        }
        if(a[i]<pvt){
            l.push(a[i])
            i++
        }else{
            r.push(a[i])
            i++
        }
    }
    
    
    return [...quick(l,p),pvt,...quick(r,p)]
} 
let s=' first secd thi 2o 1 '
function large(s){
    s = s.trim().split(' '),fir='',sec='',third='', min=s[0]
    for(let i of s ){
        if(i.length > fir.length){
            third =sec
            sec =fir
            fir=i
        }else if( i.length>sec.length){
            third =sec
            sec =i
        }else if(i.length>third.length){
            third = i
        }
        
        if(i.length<min.length){
            min=i
        }
    }
    
    return {
        first:fir,
        second:sec,
        third,
        min
    }
}

console.log(large(s))


class stack{
    constructor(){
        this.arr=[]
        this.len=0
        // this.min= Infinity
        // this.max= -Infinity
        this.min=[]
        this.max= []
        this.mid=-1
    }
    push(v){
        // Implement a Stack that rejects duplicate values
        if(this.arr.includes(v))return
        let n=this.arr.length
        
        
        this.arr[this.len++]=v
        // if(this.min>v)this.min=v
        // if(this.max<v)this.max=v
        // if(n===0)this.mid=0
        
        if(n % 2 === 0) this.mid++ 
        
        if(this.min.length===0){
            this.min.push(v)
        }else{
            this.min.push(Math.min(v,this.min[this.min.length-1]))
        }
        
        if(this.max.length===0){
            this.max.push(v)
        }else{
            this.max.push(Math.max(v,this.max[this.max.length-1]))
        }
        
        
        return
    }
    pop(){
        if(this.arr.length===0)return null
        
        let n=this.arr.length
        let t = this.arr[--this.len] 
        this.arr.length= this.arr.length-1
        if(this.arr.length === 0) this.mid = -1
        else if(n % 2 === 1) this.mid--  
        
        //recalculatiopn of min and max 
        // if(t===this.min){
        //     let m=this.arr[0]
        //     for(let i=1;i<this.arr.length;i++){
        //         if(this.arr[i]<m){
        //             m=this.arr[i]
        //         }
        //     }
        //     this.min=m
        // }
        // if(t===this.max){
        //     let m=this.arr[0]
        //     for(let i=1;i<this.arr.length;i++){
        //         if(this.arr[i]>m){
        //             m=this.arr[i]
        //         }
        //     }
        //     this.max=m
        // }
        
        this.min.pop()
        this.max.pop()
        
        
        console.log(t)
        this.get()
        return t
    }
    get(){
        console.log(this.arr)
        
    }
//     Implement Min Stack — getMin() in O(1)
//     Implement Max Stack — getMax() in O(1)
    min1(){
        console.log('min',this.min[this.min.length-1])
    }
    max1(){
        console.log('max',this.max[this.max.length-1])
    }
    // Implement a Stack with push, pop, and getMiddle() in O(1)
    mid1(){
        let m = Math.floor(this.arr.length/2)
        console.log('mid',this.arr[this.mid])
    }
}
const s1 = new stack()
s1.push(10) 
s1.push(20) 
s1.push(30) 
s1.push(40) 
s1.push(50) 
s1.push(60)
s1.get()
s1.min1()
s1.max1()
s1.mid1()
s1.pop() 
s1.min1()
s1.max1()
s1.mid1()
 