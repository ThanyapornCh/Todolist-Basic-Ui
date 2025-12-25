"use strict";
//Index Signature
// interface TransactionObj {
//     Pizza: number;
//     Books: number;
//     Job: number;
// }
const todaysTransactions = {
    Pizza: -10,
    Books: -5,
    Job: 50,
};
console.log(todaysTransactions.Pizza);
console.log(todaysTransactions['Pizza']);
let prop = 'Pizza';
console.log(todaysTransactions[prop]);
const todaysNet = (transactions) => {
    let total = 0;
    for (const transaction in transactions) {
        total += transactions[transaction];
    }
    return total;
};
console.log(todaysNet(todaysTransactions));
// todaysTransactions.Pizza = 40
console.log(todaysTransactions['Dave']);
const student1 = {
    name: "Plus",
    GPA: 3.5,
    classes: [100, 200]
};
console.log(student1.test);
for (const key in student1) {
    console.log(`${key}: ${student1[key]}`);
}
Object.keys(student1).map(key => {
    console.log(student1[key]);
});
