//quick sorting 
let n = [4,5,2,6,1,7,8,9,3,23]
let n1 = [2,3,1,4,5,6]

function quick(a){
    if(a.length<=1){
        return a
    }
    let p = a[a.length-1]
    let l=[],r=[]
    for(let i=0;i<a.length-1;i++){
        if(a[i]<p){
            l.push(a[i])
        }else{
            r.push(a[i])
        }
    }
    
    console.log(`p=${p}\n`,[...l,p,...r])
     
    return [...quick(l),p,...quick(r)] 
}
 
function Fbubble(a){
    // console.log(a)
    for(let i=0;i<a.length;i++){
        for(let j=0;j<a.length;j++){
            if(a[j]>a[i]){
                let t= a[i]
                a[i]=a[j]
                a[j]=t
            }
        console.log(j,'=>\n',a)
        }
        console.log('\n==============================\n')
    }
    return a
}

function bubble(a){
    for(let i =0;i<a.length;i++){
            console.log('loop i=',i)
        let swapped  = false
        for(let j=0;j<a.length-i-1;j++){
            if(a[j]>a[j+1]){
                let t= a[j]
                a[j]=a[j+1]
                a[j+1]= t
                swapped = true
            }
        console.log(j,'=>\n',a)
        }
        if(!swapped){
            console.log('break=====================>')
            break}
    }
    
    return a
}

n=bubble(n1)
console.log('RESULT:',n); 


function selectionSort(a){
    let max=0,minNum=-0
    for(let i=0;i<a.length;i++){
        let min= i
        for(let j=i+1;j<a.length;j++){
            //  if(a[min]>a[j]){
            //      min=j
            //  }
             
            if(a[j]<a[min]){
                min = j
                
            }
            if(a[j]<a[min] && a[j]<a[minNum] ){
                minNum = j
                
            }
            if(a[j]>a[max] ){
                max = j
                
            }
            
            
         
        }
        
        let t  = a[i]
        a[i] = a[min]
        a[min]=t
         
    }
    
    console.log(a)
    console.log('max',a[max],'min',a[minNum])
}

selectionSort([4 ,2 ,6 ,5 ,1 ,3])




// i=0
// 4 2 6 5 1 3
// i         j
//         m

// i=2
// 1 2 6 5 4 3
//     i     j
//           m

// i=3
// 1 2 3 5 4 6
//       i j
//         m









function insertion(a){
    
    for(let i=1;i<a.length;i++){ // traversing each unsorted element from i=1 [st,i,uns=>]
        let k  = a[i]
        let j= i-1
        while(j>=0 && a[j]>k){ // checking where to insert in the sorted side of array [<=st,i,un]
            a[j+1]=a[j]
            j--
        }
        a[j+1]=k
        console.log(a)
        
    }
    
    console.log('Result==>',a)
}
insertion([4,5,2,3,6,1,7])
//  ji
// 231
// 233
// j i
// 223
// jk i
//  123
// k=1
// j=[i-1] = 3
// j--


// the mechanism and movement of the working of insertion sorting 
// like with i we are moving from left i=1 position to i=n.length-1 for the purpose of checking each element 
// where as j side or j loop we are checking whether the i- th element is less than j=i-1 to 0 // which is the sorted side of the array 
// by checking each position in the sorted side starting from i-1 to 0 and if the element are > than k or i th position element we shift to right one plave for each element and then at j<k  we will put k at j+1 since all of the next sorted elements after that are shifted 
// like that we go from i=1 to n.length-1 while checking the left sorted side and shifting and placing accordinly 
// complexity i belive is O(NxM) and space complexity i belive is O(1) we are not using another space  right 

// 1️⃣ The main idea 
// Insertion sort is like sorting a hand of playing cards: 
// You start with the first card (index 0) — trivially “sorted.” 
// Then you take the next card (index i=1) and insert it into the already sorted part to its left. 
// Repeat for every element i from 1 to n-1. 
// 2️⃣ Movement of i and j 
// i loop → moves from left to right: i = 1 … n-1. 
// It picks the “current element” k = a[i] to place in the sorted side. 
// j loop (or while) → moves from right to left inside the sorted portion: j = i-1 … 0. 
// It checks each element on the left to see if it is greater than k. 
// If yes → shift it right (a[j+1] = a[j]) to make space. 
// Stop when you find a[j] <= k (or j < 0). 
// After shifting, the correct spot for k is a[j+1].

// i → picks each element one by one (right side). 
// j → scans the left sorted portion to find where k belongs. 
// Shifting happens for elements larger than k. 
// Insert k at j+1. 
// Time: O(n²), Space: O(1). ✅
// left side is sorted starting with 1 st element the each right hand is placed /inserted in the right position on the sorrted side while shifting /moving the required elements in sorted side 



function merge(l,r){
    const res = []
    let i=0,j=0
    while(i<l.length && j<r.length ){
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

function mergeSort(a){
    if(a.length<=1)return a
    const mid = Math.floor(a.length/2)
    const left  = a.slice(0,mid)
    const right = a.slice(mid)
    
    return merge(mergeSort(left) ,mergeSort(right) )
}

 const res  = mergeSort([3,27,38,49,71,54,29,38,12,17,98])
 console.log(res)
 
 
 
//  mergeSort([6,2,4,3,1,5,7])
//           /                  \
// mergeSort([6,2,4])       mergeSort([3,1,5,7])
//       /       \             /           \
//   [6]      [2,4]       [3,1]        [5,7]
//              /  \        /   \        /   \
//           [2] [4]    [3]   [1]    [5]   [7]

// Merge Steps:
// [2] + [4] → [2,4]
// [6] + [2,4] → [2,4,6]
// [3] + [1] → [1,3]
// [5] + [7] → [5,7]
// [1,3] + [5,7] → [1,3,5,7]
// [2,4,6] + [1,3,5,7] → [1,2,3,4,5,6,7]


 function quick1(a){
     if(a.length<=1)return a
     //base case return single element i.e a.length=1 
     // make a pivot and compare with the rest of elements and seperate to the left and right array based on condition like l<pvt<r
    //  recursively call that left array samething for right array to sort it out 
     let pvt = a[0]
     let l=[],r=[]
     
     for(let i=1;i<a.length;i++){
         if(a[i]>pvt){
             r.push(a[i])
         }else{
             l.push(a[i]) 
         }
     }
     
     return [...quick1(l),pvt,...quick1(r)]
     
 }
 
 console.log(...quick1([3,4,5,21,1,6,2,64]))





 ////linked list sorting 
 function merge(l,r){
    let res = [],j=0,i=0
    while(i<l.length && j<r.length){
        if(l[i]<r[j]){
            res.push(l[i])
            i++
        }else{
            res.push(r[j])
            j++
        }
    }
    
    res.push(...l.slice(i), ...r.slice(j))
    return res 
    
}

function sort(a){
    if(a.length<=1){ 
        return a
    }
    let l=[],r=[]
    let mid = Math.floor(a.length/2)
    l=a.slice(0,mid)
    r=a.slice(mid)
    
    return merge( sort(l), sort(r)) 
}

let a  = sort([1,12,3,4,5])
console.log(a)

class Node{
    constructor(v){
        this.val = v
        this.next =null
    }
}

class linkedList{
    constructor(v){
        const newNode = new Node(v)
        this.head = newNode
        this.tail = newNode
        this.length =1
    }
    push(v){ 
        const newNode = new Node(v) 
        this.tail.next = newNode
        this.tail = newNode
        this.length ++ 
    }
    pop(){
        if(this.length === 1){
            let temp = this.head
            this.head = null
            this.tail = null
            this.length = 0
            return temp
        }

        let temp = this.head 
        let prev = this.head 
        while(temp.next){
            prev = temp
            temp= temp.next
        } 
        this.tail = prev
        this.tail.next = null  
        this.length--
        return temp
    }
    get(){
        let temp = this.head , list={} ,i=1
        while(temp){
            list[`node-${i}:`]= temp.val
            temp = temp.next
            i++
        } 
        return list
    }
    
    getMid(head){
        let s = head
        let f = head
        while(f.next  && f.next.next){
            s= s.next
            f= f.next.next
        }
        return s
    }
    
    sort(head){
         if(head === null || head.next === null){ // base case of head having one node
             return head
         }
        let mid = this.getMid(head)
        let rightHead = mid.next
        mid.next = null //breaking linkedlist in two head->mid and rightHead to tail
        let leftSort = this.sort(head) //head->mid 
        let rightSort = this.sort(rightHead)      //rightHead -> tail
        
        
        return this.merge(leftSort , rightSort) 
    }
    merge(left, right ){
        let dummyNode = new Node(0)
        let res = dummyNode
        while(left  && right ){
            if(left.val < right.val){
                res.next = left
                res = res.next
                left = left.next
            }else{
                res.next = right
                res = res.next
                right = right.next
            }
        }
        if(right){
            res.next = right
        }
        if(left){
            res.next = left
        }
        
        return dummyNode.next
    }
}

let mynode = new linkedList(10)
mynode.push(70)
mynode.push(40)
mynode.push(60)
mynode.push(20)
console.log(mynode.pop())
console.log(mynode.get())
mynode.head = mynode.sort(mynode.head)
console.log(mynode.get())