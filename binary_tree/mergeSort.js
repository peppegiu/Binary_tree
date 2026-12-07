export const mergeSort = function (array) {
    let mid = Math.round(array.length / 2);
    if (array.length > 1) {  
        let leftArray = array.slice(0, mid);
        let rightArray = array.slice(mid, array.length);
        leftArray = mergeSort(leftArray);
        rightArray = mergeSort(rightArray);
        return merge(leftArray, rightArray, array);
    }
    else {
        return array;
    }
}


function merge(left, right, lastArray) {
    let i = 0;
    let j = 0;
    let k = 0
    lastArray = [];
    while (true) {
        if (left.length == 0) {
            lastArray = lastArray.concat(right);
            right = [];
            break;
        } 
        else if (right.length == 0) {
            lastArray = lastArray.concat(left);
            left = []
            break;
        }
        else if (left[0] > right[0]) {
            lastArray.push(right[0]);
            right.shift();
            i++;
        }
        else if (right[0] > left[0]) {
            lastArray.push(left[0]);
            left.shift();
            i++;
        }
        else if (right[0] == left[0]) {
            lastArray.push(right[k]);
            lastArray.push(left[j]);
            right.shift();
            left.shift();
        }
    }
    return lastArray;
}

