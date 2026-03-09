class heap{
    constructor(){
        this.arr=[]
    }
    disp(){
        console.log(this.arr)
    }
    insert(v){//min heap
        this.arr.push(v)
        //moveup -> arr end to 0 check
        let i=this.arr.length-1
        while(i>0){
            let p = Math.floor((i-1)/2)
            if(this.arr[p]>this.arr[i]){
                [this.arr[p],this.arr[i]] = [this.arr[i],this.arr[p]]
                i=p
            }else{
                break
            }
        }
    }
    remove(){
        if(this.arr.length===0)return null
        if(this.arr.length===1)return this.arr.pop()
        let t = this.arr[0]
        this.arr[0] = this.arr.pop()
        //move down-. check w/ child if min or not
        let i=0
        while(true){
            let l = 2*i+1,r= 2*i+2
            let m = i
            
            if(l<this.arr.length && this.arr[l]<this.arr[m])m=l
            if(r<this.arr.length && this.arr[r]<this.arr[m])m=r
            
            if(i!==m){
                [this.arr[i],this.arr[m]] = [this.arr[m],this.arr[i]]
                i=m
            }else{
                break
            }
        }
        return t
    }
    
    heapsort(){
        let a  = []
        while(this.arr.length){
            a.push(this.remove())
        }
        return a
    }
}


let h = new heap()
h.insert(10)
h.insert(9)
h.insert(3)
h.insert(7)
h.insert(2)
h.insert(4)
h.insert(5)
h.disp()
console.log(h.heapsort())