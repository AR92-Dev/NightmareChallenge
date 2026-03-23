let arr=[1,2,3,1,2,3,4,5]
function uniqueSub(arr){
    let narray=[]
    let arrayNew=[]
    let index=0;
    let found=false
    for(let i=0;i<arr.length;i++){
        found=false
        if(i===0){
            narray[i]=arr[i]
            index=0
        }
        else{
            for(let j=0;j<narray.length;j++){
                if(arr[i]===narray[j]){
                    found=true;
                    index=j
                    let counter=0;
                    for(let k=index+1;k<narray.length;k++){
                        arrayNew[counter]=narray[k];
                        counter+=1
                    }
                    narray=arrayNew
                    narray[narray.length]=arr[i]  
                    arrayNew=[] 
                    break; 
                }
            }
            if(found===false){
                narray[narray.length]=arr[i]
            }
        }
    }
    return narray;
}
console.log(uniqueSub(arr))
document.write(uniqueSub(arr))