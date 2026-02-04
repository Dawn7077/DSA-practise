class MyArray{
    constructor(){
        this.length =0 
        this.data = {}
    }
    push(item){
        this.data[this.length ] = item
        this.length++
        return this
    }
    
    getdata(i){
        return this.data[i]
    }
    pop(){
        let last  = this.data[this.length-1]
        console.log(last,':is being deleted------')
        delete this.data[this.length-1]
        this.length--
    }
    
    shift(){
        let first = this.data[0]
        console.log(first,':is being deleted------')
        
        for(let i =0; i<this.length-1;i++){
            this.data[i] = this.data[i+1]
        }
        delete this.data[this.length-1]
        this.length--
        
    }
    
    delbyInd(i){
        let data  = this.data[i]
        // console.log(data,':is being deleted------')
        for(let j=i;j<this.length-1;j++){
            this.data[j] = this.data[j+1]
        }
        delete this.data[this.length-1]
        this.length--
        
    }
    
}
const myarr = new MyArray()
  myarr.push('apple') 
  myarr.push('banana') 
  myarr.push('carrot') 
  myarr.push('cake')  
let b = myarr.getdata(1) 
myarr.delbyInd(1)
// console.log(myarr)


// --------linkedlist(Single list)

class Node{
    constructor(value){
        this.data = value
        this.next = null
    }
}

class LinkedList{
    constructor(value){
        this.head = new Node(value)
        this.tail = this.head
        this.length =1
    }
    push(value){
       let newNode = new Node(value)
       if(!this.head){
           this.head = newNode
           this.tail = newNode
       }
       this.tail.next = newNode
       this.tail = newNode
       this.length ++ 
    }
    pop(){
        if(!this.head){
            return undefined
        }
        
        let temp = this.head
        let prev = this.head
        
        while(temp.next){
            prev = temp
            temp = prev.next
        }
        this.tail = prev
        this.tail.next = null
        this.length--
        
        if(this.length === 0 ){
            this.head = null
            this.tail = null
        }
        
        return temp
    }
    
    unshift(value){
        let newNode = new Node(value)
        
        if(!this.head){
            this.head = newNode
            this.tail = newNode 
        }
        newNode.next = this.head
        this.head = newNode
        
        // let temp = this.head
        // this.head = newNode
        // this.head.next = temp
        this.length ++ 
        return this
    }
    
    shift(){
        if(!this.head){
            return undefined
        }
        
        let temp = this.head
        this.head = temp.next
        temp.next = null
        this.length --
        
        if(this.length ===0){
            this.tail = null
        }
        
        return temp
    }
    getZero(){
        return this.head
    }
    getLast(){
        if(!this.head)return undefined
        
        let temp = this.head
        while(temp){
            if(!temp.next)return temp
            
            temp = temp.next
            
        }
        
        // return this.tail
        
    }
    
    get(ind){
        let counter =0
        let temp = this.head
        
        while(temp){
            if(counter === ind) {
                return temp
            }
            counter ++ 
            temp = temp.next
        }
        return null
    }
    
    set(ind,v){
        let counter=0
        let temp = this.head
        
        while(temp){
            if(counter === ind){
                temp.data = v
                return {temp,ind:counter}
                
            }
            counter++
            temp = temp.next
        }
        return null
        
        
    }
    set1(ind,v){
        let temp = this.get(ind)
        if(temp){
            temp.data = v
            return temp
        }
         return null
    }
    
    insert(ind,v){
        if(ind===0){
            return this.unshift(v)
        }
        if(ind===this.length){
            return this.push(v)
        }
        
        let prev = this.get(ind-1)
        let newNode = new Node(v)
        newNode.next = prev.next
        prev.next = newNode
        this.length++
        
        return newNode
    }
    print(){
        let list = {} 
        let temp = this.head
        
        for(let i=0;i<this.length;i++){
            // if(temp){
            //     list[i]=temp
                
            // }
            // temp = temp.next
            list[`n${i}`] = this.get(i)
        }
        
        return list
        
        
    }
    
    size(){
        // return this.length
        
        let ct =0
        let temp =this.head
        
        while(temp){
            temp=temp.next
            ct ++
        }
        return ct
    }
    
    clear(){
        this.head = null
        this.tail = null
        this.length = 0 
        return this 
    }
}

const myLinklist = new LinkedList(1)
myLinklist.push(10)
myLinklist.push(20) 
myLinklist.push(30) 
console.log('New List==============\n',myLinklist)
// myLinklist.pop()
// console.log('POP==============\n',myLinklist)
// myLinklist.unshift(12)
// console.log('Unshift==============\n',myLinklist)
// let r = myLinklist.shift()
// console.log('shift==============\n',myLinklist)
// console.log('shiftReturn==============\n',r)
// console.log('get==============\n',myLinklist.get(2))
// console.log('set==============\n',myLinklist.set1(2,"hi"))  
// console.log('set==============\n',myLinklist.set1(3,"hoo")) 

console.log('All nodes==============\n',myLinklist.print())
console.log('insert==============\n',myLinklist.insert(2,"hoo")) 
console.log('All nodes==============\n',myLinklist.print())
console.log('Size====\n--',myLinklist.clear())
console.log('All nodes==============\n',myLinklist.print())









// Double linkLists
 class Dnode{
     constructor(value){
         this.data = value
         this.next = null
         this.prev = null
     }
 }
 
 class DoublyLinkedList{
     constructor(value){
         const newNode = new Dnode(value)
         this.head = newNode
         this.tail = newNode
         this.length = 1
         
     }
     
     push(val){
         let newNode = new Dnode(val)
         if(!this.head){
             this.head = newNode
             this.tail = newNode
         }
         
         let prev = this.tail
         this.tail.next = newNode
         newNode.prev = prev
         this.tail = newNode
         this.length++ 
         
         return this
     }
     pop(){
         if(this.length ===0){
             return undefined
         }
         if(this.length ===1){
             this.head = null
             this.tail = null
         }
         
         let temp = this.tail
         
         this.tail = this.tail.prev
         this.tail.next = null
         temp.prev = null
         
         this.length--
         
         return temp
     }
     
     unshift(val){
         let newNode = new Dnode(val)
         if(this.length ===0){
             this.head = newNode
             this.tail = newNode
         }
         if(!this.head){
             this.head = newNode
             this.tail = newNode
         }
         
         newNode.next = this.head
         this.head.prev = newNode
         this.head = newNode
         
         this.length++
         return this
     }
     shift(){
         if(this.length ===0){
             return undefined
         }
         
         let temp = this.head
         
         if(this.length ===1){
             this.head =null
             this.tail = null
         }
         
         
         this.head = this.head.next
         this.head.prev = null
         temp.next = null 
         
         this.length--
         return this
     }
     
     reverse(){
         let temp = this.head
         this.head = this.tail
         this.tail = temp
         
         let next = temp
         let prev = null
         
         
         // -(p-nod1-N)=(p-nod2-N)=(p-nod3-N)-
         //   p  t         n
         let i=1
         while(temp){
             console.log(i,'-> ',temp)
            next = temp.next
            
            temp.next = prev
            temp.prev = next  //   temp[prev]n-N1-p -> (p-next-n)
            prev = temp  //   [prev]n-N1-p - temp(p-N2-n)- (p-next-n)
            temp = next
            
         }
         
         return this
     }
     
     reverse2(){
         let temp = this.head //main pointer
         this.head = this.tail
         this.tail = temp
         
         let next = temp  //nextpointer
         let prev = null        //prev pointer
         
        //  console.log(temp,next)
         
         while(temp){
             next = temp.next
             temp.next = prev  //turn the next arrow to right(prev direction)
             temp.prev = next  //turn the next arrow to left(next direction)
             prev = temp  //move prev pointer to next node
             temp = next //move temp pointer to next node
         }
         
         return this 
         
         
         
     }
     
     get(){
         let temp = this.head
         let list = {}
         
         for(let i=0; i< this.length; i++){
             if(temp){
                 list[`node${i}`] = temp
             }
             temp= temp.next
         }
        
        return list
     }
      
 }
 
 let myDlinklist = new DoublyLinkedList(10)
//  console.log('Double linkedlist=======\n',myDlinklist)
 myDlinklist.push(20) 
 myDlinklist.push(30)
 myDlinklist.push(40) 
//  myDlinklist.pop() 
//  let r = myDlinklist.unshift('a')
//  console.log('unshift=======\n',myDlinklist)
 
//  myDlinklist.shift()
//  console.log('Shift=======\n',myDlinklist)

 myDlinklist.reverse2()
 console.log('\nGet=======\n',myDlinklist.get())
