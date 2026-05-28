function sum(a, b) {
    return a + b;
}
const resultSum = sum(1, 2);
console.log(resultSum);

function area(a, b) {
    return a * b;

}
console.log(area(4, 5));
function greet(name) {
    return `Hello ${name}`;
}
console.log(greet("Vũ"));
function isGreaterThan10(a) {
    if (a > 10) {
        return true;
    }
    if (a < 10) {
        return false;
    }
    return a;
}
console.log(isGreaterThan10(15));
console.log(isGreaterThan10(5));
console.log(isGreaterThan10("hehe"));

const mapping = { '(': ')', '[': ']', '{': '}' }
let stack = [];
s = "()"

var isValid = function (s) {
    const array = s.split("");
    for (let i = 0; i < array.length; i++) {
        if (array[i] == '(' || array[i] == '[' || array[i] == '{') {
            stack.push(array[i]);
        } else {
            if (stack.length == 0) {
                return false;
            }
            const top = stack.pop();
            if (mapping[top] === array[i]) {
                continue;
            } else {
                return false;
            }
        }
    }
    if (stack.length == 0) {
        return true;
    }
    return false;
}


