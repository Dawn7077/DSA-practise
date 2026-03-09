  //at each iteration we swap adjacent element and move the greater value to right and min to left start from 0th pos [3,2...]=>[2,3,1...]=>[2,1,3,4..]
 function bubble(a){
     console.log(a,'======================\n' )
     for(let i=0;i<a.length;i++){
         for(let j=0;j<a.length-1-i;j++){
             if(a[j]>a[j+1]){
                 let t= a[j]
                 a[j]=a[j+1]
                 a[j+1]=t
             }
         }
         console.log(a )
     } 
     return a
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
     res.push(...l.slice(i),...r.slice(j))
     return res
 } 
 // divide till single element and compare and merge()
 function sortMer(a){
     if(a.length<=1)return a
     
     let mid = Math.floor(a.length/2)
     let l = a.slice(0,mid)
     let r = a.slice(mid)
     
     return  merge(sortMer(l),sortMer(r))
 }
 //for each i loop find the min using min pointer and jloop and swap i and min 
 //so at each run we will get the min element in the unsorted part to right
 function selection(a){
     let min=0
     for(let i=0;i<a.length;i++){
         min=i
         for(let j=i+1;j<a.length;j++){
             if(a[min] > a[j]){
                 min=j
             }
         }
         let t = a[i]
         a[i]=a[min]
         a[min]=t 
     }
     return a
     
 }
 //using a pivot rearrange element to left array and rightarray of the pvt then recursively call quick sort again till we are left with single ele array as the base case
 function quick(a){
     if(a.length<=1)return a
     let pvt = a[0]
     let l=[],r=[]
     for(let i=1;i<a.length;i++){
         if(a[i]<pvt){
             l.push(a[i])
         }else{
             r.push(a[i])
         }
     }
     
     return [...quick(l),pvt,...quick(r)]
       
 }
 //[3,2,1]
//  j,ik
 //[2,3,1]
//  j,ik
// <--j i\k->
function insertion(a){
    for(let i=1;i<a.length;i++){
        let k=a[i]
        let j=i-1
        while(j>=0 && a[j]>k){
            a[j+1]=a[j]
            j--
        }
        a[j+1]=k
    }
    return a
}
 
 
 
 console.log(insertion([3,6,4,2,1,7,5,8,9]))



//  ==================================== HashTable
class hashtable{
    constructor(size){
        this.tableArr = new Array(size)
        this.size =size
    }
    hashfun(key){
        let total =0
        for(let i=0;i<key.length;i++){
            total+= key.charCodeAt(i)
        }
        return total% this.size
    }
    
    hashfunInt(key){
        let A = 0.6180339887
        let frac = (A* key)%1
        // console.log(Math.floor(this.size * frac),frac)
        return Math.floor(this.size * frac)
    }
    
    set(key,val){
        const ind = this.hashfun(key)
        if(!this.tableArr[ind]){
            this.tableArr[ind]=[]
        }
        for(let pair of this.tableArr[ind]){
            if(pair[0]===key){
                pair[1]=val
                return
            }
        } 
        this.tableArr[ind].push([key,val])
        
        if(this.loadfactor()>0.75){
            this.rehashing()
        }
    }
    
    get(key){
        const ind = this.hashfun(key)
        if(!this.tableArr[ind])return undefined
        
        for(let pair of this.tableArr[ind]){
            if(pair[0]===key){
                return pair[1]
            }
        }
        return undefined
    }
    
    disp(){
        for(let i=0;i<this.tableArr.length;i++){
            if(this.tableArr[i]){
                this.tableArr[i].forEach(x=>console.log(`i-pos:${i} key:${x[0]}  val:${x[1]}`))
            }
        }
    }
    
    remove(key){
        const ind = this.hashfun(key)
        if(!this.tableArr[ind]) return undefined 
        let bucket = this.tableArr[ind]
        for(let i=0;i<bucket.length;i++){
            if(bucket[i][0]==key){
                return this.tableArr[ind].splice(i,1)
            }
        }
         return undefined 
    }
    
    loadfactor(){
        let count=0
        for(let i=0;i<this.tableArr.length;i++){
            let bucket = this.tableArr[i]
            if(bucket){
                count+= bucket.length
            }
                
        }
        
        return count/this.size
    }
    
    rehashing(){
        console.log('-------rehasing---------',this.loadfactor())
        this.size = this.size*2
        let oldtable = this.tableArr
        this.tableArr = new Array(this.size)
        
        for(let bucket of oldtable){ 
            if(bucket){
                for(const [key,val] of bucket){
                    this.set(key,val)
                }
            }
        }
        
        
        console.log('-------Rehashed---------',this.loadfactor())
    }
    
    
}

 const hash = new hashtable(5)
 hash.set('a',10)
 hash.set('b',20)
 hash.set('c',30)
 hash.disp()
 hash.set('d', 40)   
 hash.set('e', 50)
    //  hash.set(1,10)
    //  hash.set(2,20)
    //  hash.set(4,30)
 hash.disp()
//  console.log(hash.hashfunInt(121))
 console.log( hash.remove('b'))

 
 hash.disp()




 class stack{
    constructor(s){
        this.arr = new Array(s)
        this.top =-1 //for showing as no value or position in  array 
        this.size = s
        
    }
    //lifo 1(top)<-2,3,4,5(last)<-entry/addin
    
    push(v){
        if(this.top === this.size-1){
            console.log(`Stack overflow resizing from ${this.size}=>${this.size *2}`)
            this.resize()
        }
        this.top++ // moving pointer eg.-1 => 0 
        this.arr[this.top] = v
    }
    pop(){
        if(this.top<=-1){
            console.log(`Stack underflow-undefined`)
            return null 
        }
        const r = this.arr[this.top]
        this.arr[this.top] = undefined
        this.top--
        return r
    }
    peek(){
        if(this.top<=-1)return null
        return this.arr[this.top]
    }
    get(){
        for (let i=0;i<=this.top;i++){ 
            console.log(this.arr[i])
        }
        // for (let i=0;i<this.size;i++){
        //     if(this.arr[i]===undefined)return
        //     console.log(this.arr[i])
        // }
        return
    }
    
    resize(s){
        const oldArr = this.arr
        let oldsize = this.size
        this.arr = new Array(oldsize*2)
        this.size = this.size*2
        
        for(let i=0;i<= this.top ;i++){
            this.arr[i] = oldArr[i]
        }
    }
}

const myarr = new stack(5)
myarr.push(1)
myarr.push(2)
myarr.push(3)
myarr.push(4)
myarr.push(5)
myarr.push(6)
myarr.get()
myarr.pop()
myarr.pop()
myarr.pop()
myarr.get()


// anagram checker
function anag(s,t){
    if(s.length !== t.length)return false
    let chr ={}
    for(let c of s){
        if(!chr[c]){
            chr[c]=1
        }else{
            chr[c]=chr[c]+1
        }
    }
    
    for(let c of t){
        if(!chr[c])return [false,c]
        chr[c]--
    }
    
    return chr
}
console.log(anag('caat','taacc'));


// ================> midpop problem
class node{
    constructor(v){
        this.val =v 
        this.next= null
    }
}
class queue{
    constructor(v){
        const que =new node(v)
        this.first =que 
        this.last= que
        this.length=1
    }
    push(v){
        const que =new node(v)
        if(this.length===0){
            this.first =que 
            this.last= que
        }else{
            this.last.next =que
            this.last = que
        }
        this.length++
        return this
        
    }
    
    pop(){
        if(this.length===0)return undefined
        let temp =this.first
        this.first =this.first.next
        temp.next =null
        this.length--
        return temp
    }
    
    get(){
        if(this.length===0)return undefined
        
        let list={},i=1,temp=this.first
        
        while(temp){
            list[`q${i}|`]=temp.val
            i++
            temp=temp.next
        }
        
        return list
    }
    
    midpop(){
        if(this.length===0)return undefined
        if(this.length===1){
            let temp=this.first
            temp.next=null
            this.first=null
            this.last=null
            this.length=0
            return temp
        }
        //using fast slow method to pop out middle element
        //s=1,f=1 -> s=21,f=3(f.next.next),
        let temp=this.first, s=temp,f=temp
        let prev=null
        //123456
        while(f.next && f.next.next){
            prev=s
            s=s.next
            f=f.next.next
        }
        if(s===this.first){
            return s
        }
        if(prev){
            let t=s
            prev.next = s.next
            t.next=null
            this.length--
            return t
        }
        
    }
}

const q = new queue(1)
q.push(2)
q.push(3)
q.push(4)
q.push(5)
q.push(6)
q.push(7) 
console.log(q.get())
console.log(q.midpop())
console.log(q.get())


// count occurence or frequency of each character
function count(s){
    let chr={}
    for(let c of s){
        if(!chr[c]){
            chr[c] =1
        }else{
            chr[c]+=1 
        }
    }
    return chr
}
console.log(count('mississipi'))
 