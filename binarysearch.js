
// recursion && binary search
function factorial(n){
    if(n===0 ||n===1)return 1
    
    return n*(factorial(n-1))
}

function fibb(n){
    if(n===1||n===0) return 1
    
    return fibb(n-1)+fibb(n-2)
}


let arr = [1,3,7,2,4,9,23,6,54,27,36]
function Binary(a,k){
    a= a.sort((a,b)=>a-b) 
    let l=0,h=a.length-1,mid,found=false
    while(l<=h){
        mid = Math.floor((l+h)/2)
        if(a[mid]===k){
            found=true
            break
        }
        else if(a[mid]<k){
            l=mid+1
        }else{
            h=mid-1
        }
    }
    return found?{found,pos:mid,a}:{found,key:k,a}
}
let ans = Binary(arr,223)

function  count(n){
    console.log(n)
    if(n===1) return "Count down Finished"
    
    return count(n-1)
}

function linear(a,v){
    for(let i=0;i<a.length;i++){
        if(a[i]===v)return i
    }
    return 'not found'
}
//recursion
function recursiveLinear(a,v,i=0){
    if(i>a.length-1)return -1
    if(a[i]===v) return i
    else{  
        return recursiveLinear(a,v,++i) 
    }
}

function RecBinary(a,k,l=0,h= a.length-1){
    
    // let l=0
    // let h= a.length-1
    let mid
    while(l<=h){
        mid=Math.floor((l+h)/2)
        if(a[mid]===k) return mid
        if(k>a[mid]) return RecBinary(a,k,mid+1,h)
        else return RecBinary(a,k,l,mid-1)
    }
}
arr.sort((a,b)=>(a-b))
 
console.log(arr);
console.log( RecBinary(arr,23)); 