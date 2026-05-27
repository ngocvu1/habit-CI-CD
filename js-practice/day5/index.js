const user = [
    { name: "An", age: 20 },
    { name: "B", age: 17 }
]

function getNameByAge(userList){
  for(const u of userList){
    if(u.age > 18){
        console.log(u.name);
    }
  }
}
getNameByAge(user);

function sumAge(users){
    let tongAge = 0;
    for(const u of users){
        tongAge += u.age;
    }
    console.log(tongAge);
    

}
sumAge(user);

function formatUser(users){
    let nameAge ;
    for(const u of users){
     nameAge =`${u.name} - ${u.age}`
     console.log(nameAge)
    }

}
formatUser(user);
