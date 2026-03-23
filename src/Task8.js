let arr_8 = [1, 2, 2, 3, 1, 2, 3];
let target_8 = [1, 2, 3];

function minsup(arr_8, target_8) {
    let map = {};
    let required = 0;
    
    for (let i = 0; i < target_8.length; i++) {
        if (map[target_8[i]] === undefined)
             {
            map[target_8[i]] = 1;
            required += 1;
        } else {
            map[target_8[i]] += 1;
        }
    }

    let left = 0;
    let right = 0;
    let current = 0;
    let minLen = arr_8.length + 1; 
    let bestLeft = 0;
    let bestRight = 0;

    for (right = 0; right < arr_8.length; right++) {
        let rightNum = arr_8[right];
        
        if (map[rightNum] !== undefined)
             {
            map[rightNum] -= 1;
            if (map[rightNum] === 0) {
                current += 1;
            }
        }

        while (current === required) {
            let currentLen = right - left + 1;
            
            if (currentLen < minLen) {
                minLen = currentLen;
                bestLeft = left;
                bestRight = right;
            }

            let leftNum = arr_8[left];
            if (map[leftNum] !== undefined) 
                {
                map[leftNum] += 1;
                if (map[leftNum] > 0) {
                    current -= 1;
                }
            }
            left += 1;
        }
    }

    let result = [];
    if (minLen === arr_8.length + 1) {
        return result; 
    } else {
        let index = 0;
        for (let i = bestLeft; i <= bestRight; i++) {
            result[index] = arr_8[i];
            index += 1;
        }
        return result;
    }
}

console.log(minsup(arr_8, target_8));