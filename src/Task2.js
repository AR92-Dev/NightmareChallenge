let record =[1,4,20,3,10,5]
let target = 33
function findTarget(record,target){
    let index_1=0;
    let index_2=0
    let result=-1
    let start_index=0
    while(result===-1){
        let sum=0
        for(let i=start_index;i<record.length;i++){
            sum+=record[i]
            if(sum===target){
                result=sum;
                index_1=start_index;
                index_2=i;
                break;
            }
            else if(sum>target){
                start_index+=1;
                break;
            }
            if(i===record.length-1){
                result =0;
                break; 
            }
                
    }
    }
    if(result===target){
        console.log(index_1,index_2)
    document.write(`<pre>start= ${index_1}
end= ${index_2}</pre>`) 
    }
    else{
        console.log(-1)
    document.write(-1) 
    }
       
}
findTarget(record,target)