
function double(nums) {
    let array = [];
    for (let i = 0; i < nums.length; i++) {
        const n = nums[i];
        const n2 = n * 2;
        array.push(n2);
    }
    return console.log(array);
}
function double2(nums) {
    let list = [];
    nums.forEach((n) => {
        list.push(n * 2);
    });
    console.log(list);
}
function double3(nums) {
    const d = nums.map(n => n * 2);
    console.log(d);

}

// double([1, 2, 3])
// double2([1, 2, 3])
// double3([1, 2, 3])

function filterGreater(nums) {
    let list = [];
    for (let i = 0; i < nums.length; i++) {
        const n = nums[i];
        if (n > 5) {
            list.push(n);
        }

    }
    console.log(list);
}



// filterGreater([2,6,3,8])

function sumArray(nums) {
    let tong = 0;
    // nums.forEach((n)=>{
    //     tong += n  ;
    // });
    for (const n of nums) {
        tong += n;
    }
    console.log(tong);

}
// sumArray([1,2,3,4]) 

function max(nums) {
    const max = Math.max(...nums);
    console.log(max);
}
function maxNgu(nums) {
    const sort = nums.sort((a,b)=>b-a);
    console.log(sort[0]);
    // let max = 0;
    // for (let i = 0; i < nums.length; i++) {
    //     if (nums[i] > max) {
    //         max = nums[i];
    //     }
    // }
    // console.log(max);
}

maxNgu([1, 9, 3, 7, 10, 5,50])

function merTwoList(list1, list2) {
    const merged = [...list1, ...list2];
    let list = [];

    // const sort = merged.sort((a, b) => b - a)
    // console.log(sort);

}
merTwoList([1, 2, 4], [1, 3, 4])