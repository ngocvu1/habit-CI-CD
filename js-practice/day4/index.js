function getUser() {
    return new Promise(resolve => {
        setTimeout(() => {
            resolve({ name: "An", age: 20 });
        }, 1000);
    });
}

async function userControl() {
    const user = await getUser();
    console.log(user);
    console.log(user.name);
    let isAdult;
    if (user.age > 18) {
        isAdult = true;
    }
    console.log(isAdult)

}
userControl();