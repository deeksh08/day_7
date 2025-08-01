//Problem 1
let order = [
  { orderId: 1, deliveryTime: "12:00" },
  { orderId: 2, deliveryTime: "12:30" }
]

let orders = { orderId: 3, deliveryTime: "12:15" };
order.splice(1,0,orders);
console.log(order);




//Problem 2
let users = [
  { username: "ali", isActive: true },
  { username: "sara", isActive: false },
  { username: "john", isActive: true }
]
let newUsers = users.filter(user => {
    return user.isActive === true;
})
console.log(newUsers);




//Problem 3
// movieDurations = [90, 85, 75, 60, 120, 150, 125];
// targetTime = 250;
function twoPointer(arr,target){
    arr.sort((a,b) => a-b);
    let left = 0;
    let right = arr.length-1;
    while(left<right){
        let sum = arr[left]+arr[right];
        if(sum === target){
            return [arr[left],arr[right]];
        }else if(sum<target){
            left++;
        }else{
            right--;
        }
    }
    return `pair not found`;
}
console.log(twoPointer([90, 85, 75, 60, 120, 150, 125],250));

