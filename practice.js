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
 