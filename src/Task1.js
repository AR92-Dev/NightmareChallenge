let log =[
  { event:"click", time:1 },
  { event:"click", time:2 },
  { event:"scroll", time:3 },
  { event:"scroll", time:4 },
  { event:"click", time:5 }
]
function LogCompress(log){
let log_Comp =[]
let temp =log[0].event;
let index=0;
let counter=0;
    for(let i=0;i<log.length;i++){
        if(temp===log[i].event){
            counter+=1
        }
        else{
           log_Comp[index]={event:log[i-1].event, time:counter} 
           index+=1;
           temp=log[i].event
           counter=1;
        }
        
    }
    log_Comp[log_Comp.length]={event:log[log.length-1].event, time:counter} 
    return log_Comp
}
document.write(`<pre>${JSON.stringify(LogCompress(log),null,2)}</pre>`)
console.log(LogCompress(log))