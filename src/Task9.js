let arr_9 = [2, -1, 1, 2, 2];

function hasCycle(arr_9) {
    let visited = [];
    let i = 0;
    while (i >= 0 && i < arr_9.length) {
        if (visited[i] === true) {
            return true;
        }
        visited[i] = true;
        i = i + arr_9[i];
    }
    return false; 
}

console.log(hasCycle(arr_9));