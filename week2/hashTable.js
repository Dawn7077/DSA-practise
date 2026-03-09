class Hashtable{
    constructor(size){
        this.table = new Array(size)
        this.size = size
    }
    
    hashFunc(key){
        let total =0 
        for(let i=0; i<key.length;i++){
            total += key.charCodeAt(i)
        } 
         
        return total % this.size
    }
    
    set(key,val){
        const index = this.hashFunc(key)
        if(!this.table[index]){
            this.table[index]= []
        }
        //            ind
        // hashtable[[k,v],[],[],[]]
        for(let pair of this.table[index]){
            if(pair[0]===key){
                pair[1]=val  // update the val to key if key is already present
                return
            }
        }
        
        this.table[index].push([key,val]) //new key push the k and v 
        
    }
    
    get(key){
        const index = this.hashFunc(key)
        if(!this.table[index]){
            return undefined
        }
        
        for(let pair of this.table[index]){
            if(pair[0]===key){
                return pair[1]
            }
        }
        
        return undefined
        
        
    }
    
    remove(key){
        const index = this.hashFunc(key)
        if(!this.table[index]){
            return undefined
        }

        // for(let pair of this.table[index]){
        //     if(pair[0]===key){
        //          pair[1] = undefined
        //         return
        //     }
        // }
        
        
        // index=[  [key,val], [key,val], [key,val]  ]
        let array = this.table[index]
        
        for(let p =0; p<array.length;p++){
            if(array[p][0] === key){
                return this.table[index].splice(p,1)
            }
        }
        
        return undefined
        
        
    }
    
    
    
    
    set1(key,val){ // with collision
        const index = this.hashFunc(key)
        this.table[index] = val
    }
    
    get1(key){
        const index = this.hashFunc(key)
        return this.table[index]
    }
    
    remove1(key){
        const index = this.hashFunc(key)
        // this.table.splice(index,1)
        this.table[index] =undefined
    }
     
    
    display(){
        console.log('=================') 
        for(let i=0 ;i<this.table.length;i++){
            // if(this.table[i]){
            //  let pair = this.table[i].map(x=>x)
            //  this.table[i].forEach(x=> console.log('key:',x[0],'val:',x[1]))
             
            // }
             
             
             if(this.table[i]) this.table[i].forEach(x=>console.log(i,'=key:"',x[0],'"- val:',x[1]))
             
        } 
    }
    
}

const table = new Hashtable(5)
table.set('a',10)
table.set('b',20)
table.set('c',30)


table.display()
table.get('c')
table.set('c',40)
table.set('d',35)
table.set('f',25)
table.set('name','Dawn')
table.display()
console.log(table.set('name','dawn'))
table.display()
console.log('removing',table.remove('name'))
table.display()


// function hashfun(s){
//     let t=0 
//     for(let i=0;i<s.length;i++){
//         console.log('i=',s.charCodeAt(i));
//         t+= s.charCodeAt(i)
//         console.log(t);
//     }
//         console.log(t%5);
// }
// hashfun('abc')



// =====================rehashing and loadfactor===============

 class hashtable{
     constructor(size){
         this.tableArr = new Array(size)
         this.size = size
     }
     
     hashFun(key){
         let total =0 
         for(let i=0 ;i<key.length;i++){
             total+= key.charCodeAt(i)
         }
         return total% this.size
     }
     
     set(key,val){
         const index = this.hashFun(key)
         if(!this.tableArr[index]){
             this.tableArr[index]=[]
         }
         for(let pair of this.tableArr[index]){
             if(pair[0]===key){
                 pair[1]=val
                 return
             }
         }
         
         this.tableArr[index].push([key,val])
         
         if(this.loadFactor()>0.75){
             this.rehashing()
         }
     }
     get(key){
         const index = this.hashFun(key)
         if(!this.tableArr[index]){
             return undefined
         }
         for(let pair of this.tableArr[index]){
             if(pair[0]===key){
                 return pair[1]
             }
         }
         return undefined
     }
     disp(){
         for(let i=0;i<this.tableArr.length;i++){
             if(this.tableArr[i]){
                 this.tableArr[i].forEach(x=>console.log(`pos:${i}-key:${x[0]}-val:${x[1]}`))
             }
         }
     }
     
     remove(key){
         const ind = this.hashFun(key)
         if(!this.tableArr[ind])return undefined
         let a =this.tableArr[ind] //pos i array nested
         for(let i=0;i<a.length;i++){
             if(a[i][0]===key){
                 return this.tableArr[ind].splice(i,1)
             }
         }
         
         return undefined
     }
     
     loadFactor(){
         let count =0
         for(let i=0;i<this.tableArr.length;i++){
            //  if(this.tableArr[i]){
            //      this.tableArr[i].forEach(x=>{
            //          if(x[0] &&x[1]){
            //              count++
            //          }
            //      })
            //  }
             
            //  or 
            if(this.tableArr[i]){
                count+= this.tableArr[i].length
            }
                
         }
         
         return count/this.size
         
     }
     
     rehashing( ){
         console.log('**Before Rehashing============** loadFactor:',this.loadFactor())
            this.disp()
         console.log('**Rehashing-------------------** ')
         this.size = this.size*2
         let oldTable = this.tableArr
         this.tableArr = new Array(this.size)
         
         for(const bucket of oldTable){ //bucket is i positon array
             if(bucket){
                 for(const [key,val] of bucket){ // and [key,val] 
                     this.set(key,val)
                 }
             }
         }
         
     }

     sumof(){
         let sum=0
         for(let bucket of this.tableArr){
             if(bucket){
                 for (let [key,val] of bucket){
                     if(typeof(val)==='number'){
                         sum+=val
                     }
                 }
             }
         }
         console.log(sum)
         return sum
     }
     
     
     
 }
 
 const hash = new hashtable(5)
 hash.set('a',10)
 hash.set('b',20)
 hash.set('c',30)
 hash.set('d', 40)   
 hash.set('e', 50)
 
 hash.disp()
console.log("Load factor:", hash.loadFactor())
console.log("Table size:", hash.size)
