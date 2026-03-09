class  Heap1{
    constructor(){
        this.arr=[]
    }
    insertMax(v){
        
        this.arr.push(v)
        let i= this.arr.length-1
        while(i>0){
            let parent = Math.floor((i-1)/2)
            if(this.arr[parent]<this.arr[i]){
                [this.arr[parent],this.arr[i]]= [this.arr[i],this.arr[parent]]
                i=parent
            }
            else{
                break
            }
        }
    }
    
    insert(v){
        this.arr.push(v)
        let i=this.arr.length-1
        while(i>0){
            let pt = Math.floor((i-1)/2)
            if(this.arr[pt]> this.arr[i]){
                [this.arr[pt],this.arr[i]] = [this.arr[i],this.arr[pt]]
                i=pt
            }else{
                break
            }
        }
        
    }
    
    deleteMax(){
        console.log(this.arr[0])
        let t = this.arr.pop()
        this.arr[0]=t
        let i=0
        while(i<this.arr.length){
            let l = 2*i+1, r = 2*i+2
            if(this.arr[l]>this.arr[r]){
                if(this.arr[i]<this.arr[l]){
                    [this.arr[i],this.arr[l]] = [this.arr[l],this.arr[i]]
                    i=l
                }else{
                    break
                }
            }else{
                if(this.arr[i]<this.arr[r]){
                    [this.arr[i],this.arr[r]] = [this.arr[r],this.arr[i]]
                    i=r
                }
                else{
                    break
                }
            }
        }
        
    }
    
    delete1(){
        console.log(this.arr[0])
        this.arr[0] = this.arr.pop()
        let i=0
        while(i<this.arr.length){
            let l = 2*i+1 , r = 2*i+2 
            if(this.arr[l]<this.arr[r]){
                // if( this.arr[l]===undefined ||  this.arr[r]===undefined )break
                if( l>=this.arr.length || r>=this.arr.length )break
                
                if(this.arr[l]<this.arr[i]){
                    [this.arr[l],this.arr[i]] = [this.arr[i],this.arr[l]]
                    i=l
                }else{
                    break
                }
            }else{
                if(this.arr[r]<this.arr[i]){
                    [this.arr[r],this.arr[i]]  = [this.arr[i],this.arr[r]] 
                    i=r
                }else{
                    break
                }
            }
         
            
        }
    }
     
    
    
    disp(){
        console.log(this.arr)
    }
}


const h1 = new  Heap()
h1.insert(70)
h1.insert(20)
h1.insert(10)
h1.insert(21)
h1.insert(39)
h1.insert(40)
h1.insert(60)
h1.disp()
h1.insert(90)
h1.disp()
h1.delete1()
h1.disp()

// ==================================

class heap{
    constructor(){
        this.arr=[]
        this.len=0
    }
    
    disp(){
        let a =[]
        let i=0
        while(i<this.len){
            a.push(this.arr[i])
            i++
        }
        console.log(a)
    }
    
    insertMax(v){
        this.arr.push(v)
        this.len++
        let i = this.arr.length-1
        while(i>0){
            let p = Math.floor((i-1)/2)
            
            if(this.arr[i]>this.arr[p]){
               [ this.arr[i], this.arr[p]]  = [this.arr[p],this.arr[i]]
               i=p
            }
            else{
                break
            }
        }
    }
    
    insertMin(v){
        this.arr.push(v)
        let i= this.arr.length-1
        
        while(i>0){
            let p = Math.floor((i-1)/2)
            
            if(this.arr[i]<this.arr[p]){
                [this.arr[i],this.arr[p]]= [this.arr[p],this.arr[i]]
                i=p
            }
            else break
        }
    }
    
    delete(){
        if(this.arr.length===0)return null 
        if(this.arr.length===1)return this.arr.pop()
         
        let t =this.arr.pop()
        let pre = this.arr[0]
        this.arr[0] = t

        let i=0
        let len = this.arr.length
        while(i<this.arr.length){
            let l=2*i+1, r=2*i+2
            let m=i
            if(l<len && this.arr[l]> this.arr[m])m=l
            if(r<len && this.arr[r]> this.arr[m])m=r
            
            if(i!==m){
                [this.arr[i], this.arr[m]] = [this.arr[m],this.arr[i]]
                i=m
            }else{
                break
            }
            
        }
        
        console.log(pre)
        this.disp()
        return pre
        
    }
    
    
    heapsort(){
        let len = this.arr.length-1
        for(let i= len; i>0;i--){
            [this.arr[0],this.arr[i]] = [this.arr[i],this.arr[0]]
            
            let j=0
            while(j<i){
                let l=2*j+1, r= 2*j+2
                let m = j
                
                if(l< i && (this.arr[l]>this.arr[m]))m=l
                if(r< i && (this.arr[r]>this.arr[m]))m=r
                
                if(m!==j){
                    [this.arr[j],this.arr[m]] = [this.arr[m],this.arr[j]]
                    j=m
                }else {
                    break
                }
                  
            }
        }
    }
    
    heapifymax(a){
        let i = a.length-1
        
        while(i>=0){
            //checking l and r child
            let l = 2*i+1, r=2*i+2
            if(l>a.length-1 || r > a.length-1){
                i--
                continue
                //out of bound check
            } 
            if(a[l]>a[r]){
                if(a[i]<a[l]){
                    [a[i],a[l]] = [a[l],a[i]]
                }
            }else{
                if(a[i]<a[r]){
                    [a[i],a[r]] = [a[r],a[i]]
                }
            }
             
            i--
        }
        
        console.log(a)
    }
    
    
    
}



const h =new heap()
h.insertMax(10)
h.insertMax(20)
h.insertMax(15)
h.insertMax(30)
h.insertMax(40)
let ar =[10,20,15,12,40,25,18]
h.heapifymax(ar)