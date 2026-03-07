
// ||
let input1 = '';
const didProvideInput1 = input1 || false;

console.log(didProvideInput1)
/*
we know empty string is falsy value 
There for || will look the all falsy values and will fallback the value of the right side of ||
 */

let input2 = '';
const didProvideInput2 = input2 ?? false;

/*
Now ?? operetor or null coelescing is only looking null and undefined values 
and if is finds it will fallback the value of the right side of it self ??

Therefore didProvideInput2 is and empty string
*/

console.log(didProvideInput2) // empty string