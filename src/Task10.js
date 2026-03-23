let arr_10 = [
  { height: 7, inFront: 0 },
  { height: 4, inFront: 4 },
  { height: 7, inFront: 1 },
  { height: 5, inFront: 0 },
  { height: 6, inFront: 1 },
  { height: 5, inFront: 2 }
];

function Queue(arr_10) {
    for (let i = 0; i < arr_10.length; i++) {
        for (let j = 0; j < arr_10.length - 1 - i; j++) {
            if (arr_10[j].height < arr_10[j+1].height || 
               (arr_10[j].height === arr_10[j+1].height && arr_10[j].inFront > arr_10[j+1].inFront)) {
                let temp = arr_10[j];
                arr_10[j] = arr_10[j+1];
                arr_10[j+1] = temp;
            }
        }
    }
    let result = [];
    let resultLength = 0;

    for (let i = 0; i < arr_10.length; i++) {
        let person = arr_10[i];
        let targetIndex = person.inFront;
        for (let j = resultLength; j > targetIndex; j--) {
            result[j] = result[j-1];
        }
        result[targetIndex] = person;
        resultLength += 1;
    }

    return result;
}

console.log(Queue(arr_10));