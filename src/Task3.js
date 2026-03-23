let stock=[7,1,5,3,6,4]
function MaxProf(stock){
    let min=stock[0];
    let max_prof=0;
    for(let i=0;i<stock.length;i++){
        if(stock[i]<min){
            min=stock[i]
        }
        if(stock[i]-min>max_prof){
            max_prof=(stock[i]-min)
        }
    }
    return max_prof
}
console.log(MaxProf(stock))
document.write(MaxProf(stock))