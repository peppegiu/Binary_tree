export const removeDuplicate = function (array) {
    const result = array.filter((element, index) => array.indexOf(element) == index);
    return result;
}

