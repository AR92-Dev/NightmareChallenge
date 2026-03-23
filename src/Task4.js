let buildings=[0,1,0,2,1,0,1,3,2,1,2,1]

function WaterTrap(buildings){
    let right_ind=0;
    let left_ind=0;
    let right=[]
    let left=[]
    let sum=0;
    for(let i=0;i<buildings.length;i++){
        if(right_ind>buildings[i]){
            right[i]=right_ind
        }
        else{
            right[i]=buildings[i];
            right_ind=buildings[i]
        }
    }
    for(let i=buildings.length-1;i>=0;i--){
        if(left_ind>buildings[i]){
            left[i]=left_ind
        }
        else{
            left[i]=buildings[i];
            left_ind=buildings[i]
        }
    }
    for(let i=0;i<buildings.length;i++){
    let  min=0
    if(right[i-1]===undefined){
        min =0
    }
    else if(left[i+1]===undefined){
        min=0
    }
    else if(right[i-1]>left[i+1]){
        min=left[i+1]
    }
    else{
        min=right[i-1]
    }
    if(min <= buildings[i]){
        sum+=0
    }
    else{
        sum+=min-buildings[i]
    }
    
    }
    return sum
}
console.log(WaterTrap(buildings))
document.write(WaterTrap(buildings))