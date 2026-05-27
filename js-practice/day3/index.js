// day 3 object


function getName(object) {
    console.log(object.name);
}

getName({ name: "An", age: 20 })

function createrUser(object) {
    let list = [];
    list.push({ name: object.name, age: object.age });
    console.log(list);
}
createrUser({ name: "An", age: 20 })

const user = {
    name: "vũ",
    age: 23,
}

function updateAge(object, valueUpdate) {
    object.age = valueUpdate;
    console.log(user);
}
updateAge(user, 18)

function isAdult(object) {
    if (object.age < 18) {
        return false;
    } else {
        return true;
    }
}
console.log(isAdult({ age: 18 }));