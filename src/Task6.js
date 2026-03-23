let numbers =[1,2,3,4]
function productarr(numbers){
    let left=[]
    let right=[]
    let sum_1=1;
    let sum_2=1;
    let arrayproduct=[]
    for(let i=0;i<numbers.length;i++){
        left[i]=sum_1*=numbers[i]
    }
    for(let i=numbers.length-1;i>=0;i--){
        right[i]=sum_2*=numbers[i]
    }
    for(let i=0;i<numbers.length;i++){
        if(left[i-1]===undefined){
            arrayproduct[i]=1*right[i+1]
        }
        else if(right[i+1]===undefined){
            arrayproduct[i]=left[i-1]*1
        }
        else{
            arrayproduct[i]=left[i-1]*right[i+1]
        }
    }
    return arrayproduct
}
console.log(productarr(numbers))
document.write(productarr(numbers))
