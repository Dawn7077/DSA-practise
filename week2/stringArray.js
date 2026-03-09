function str(s){
    let regex = /^[a-zA-Z0-9]/
    let a =[]
    // for(let c of s){
    //     if(regex.test(c))a.push(c)
    // }
    // for(let i=0;i<a.length/2;i++){
    //     let t= a[a.length-1-i]
    //     a[a.length-1-i] = a[i]
    //     a[i] =t
    // }
    // for(let i=0;i<s.length;i++){
    //     if(regex.test(s[i]))a.unshift(s[i])
    // }
    s = s.split('')
    let l=0 ,h=s.length
    while(l<h){
        if(regex.test( s[l] ) && regex.test( s[h] ) ){
            let t= s[l]
            s[l] = s[h]
            s[h] = t
            l++
            h--
        }else if(!regex.test( s[l] )   ){
            l++ 
        }
        else {
            h-- 
        }
    }
    
    // return a.join('')
    return s.join('')
}

function palindrome(s){
    let regex = /^[a-zA-Z0-9]/
    let a =[]
    for(let c of s){
        if(regex.test(c))a.push(c)
    }
    let b= ''
    for(let c of a ){
        b=c+b
    }
    
    return(b===a.join(''))
}

function palindromeRec(s,i=0){  
    
    let k=s.length-i-1
    if(i>k)return true
    if(s[i]!==s[k]) return false
    
    return palindromeRec(s,i+1) 
}

function intRev(n){
    let s = String(n)
    let a = s.split('')
    for(let i=0;i<a.length/2;i++){
        let t= a[i]
        a[i]= a[a.length-1-i]
        a[a.length-1-i] = t
    }
    n= Number(a.join(''))
    console.log(n)
    
    return n
}

function cap(s){
    s= s.toLowerCase()    //----O(n)
    // s= s.split(' ').map(x=> x[0].toUpperCase()+ x.slice(1)).join(' ')
    s= s.split(' ')  //----O(n)
    for(let i=0;i<s.length;i++){   //----O(n)
        
        s[i] = s[i][0].toUpperCase() + s[i].slice(1)  //----O(n+1)
        console.log(s[i])
    }
    return  s.join('=')  //----O(n)
} 

function steps(n){
    let c = 0 
    while (n>1){
        n= Math.floor(n/2)
    console.log(n);
        c++
    }
    console.log('steps---');
    return c
}

function subarray(a,k){
    let arr =[],temp=[]
    for(let i =0;i<k;i++){
        temp[i]=(a[i])
    }
    arr.push(temp)
    for(let i=k;i<a.length;i++){
        
    }
    console.log(arr)
}
subarray([1,2,3,4,5,6],3)

 


class node{
    constructor(v){
        this.val =v
        this.next =null
    }
}
class listnode{
    constructor(v){
        let list = new node(v)
        this.head = list
        this.tail = list
        this.length=1
    }
    
    push(v){
        let newList = new node(v)
        this.tail.next = newList
        this.tail = newList
        this.length++
    }
    get(){
        let list={}
        let i=1
        let temp = this.head
        
        while(temp){
            list[`node${i}`] = {val:temp.val,next:temp.next}
            temp = temp.next
            i++
        }
        
        return list
    }
    getR(){
        let list={}
        let i=1
        let temp = this.head
        let next = temp.next , prev = null
        while(temp){ 
            next = temp.next
            temp.next = prev
            prev = temp
            temp = next
            list[`node${i}`] = prev
            i++
        }
        
        this.head = prev
        
        
        return list
    }
}

let mylist = new listnode(10)
mylist.push(20)
mylist.push(30)
mylist.push(40)

console.log(mylist.getR()); 
console.log(mylist.get()); 