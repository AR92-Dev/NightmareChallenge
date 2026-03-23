let path=[
  [1,2,3],
  [4,5,6],
  [7,8,9]
]


function move(path){
    let newarrayPath=[]
    let pathnumbers=path.length
    let top=0
    let bottom=path.length-1;
    let left=0;
    let right=path[0].length-1
    let finished=false
    let index=0;
    while(top <= bottom && left <= right){
        for(let i =left;i<=right;i++){
            newarrayPath[index]=path[top][i]
            index+=1
        }
        top+=1
        for(let i=top;i<=bottom;i++){
            newarrayPath[index]=path[i][right]
            index+=1
        }
        right-=1
        for(let i=right;i>=left;i--){
            newarrayPath[index]=path[bottom][i]
            index+=1
        }
        bottom-=1
        for(let i=bottom;i>=top;i--){
            newarrayPath[index]=path[i][left]
            index+=1
        }
        left+=1
    }
    return newarrayPath
}
console.log(move(path))