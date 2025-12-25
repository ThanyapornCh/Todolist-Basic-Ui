//Index Signature


interface TransactionObj {
   readonly [index: string]: number
}
// interface TransactionObj {
//     Pizza: number;
//     Books: number;
//     Job: number;
// }

const todaysTransactions: TransactionObj = {
    Pizza: -10,
    Books: -5,
    Job: 50,
}

console.log(todaysTransactions.Pizza)
console.log(todaysTransactions['Pizza'])

let prop: string = 'Pizza'
console.log(todaysTransactions[prop])

const todaysNet = (transactions: TransactionObj): number => {
    let total = 0;
    for (const transaction in transactions) {
        total += transactions[transaction]
    }
    return total
}
console.log(todaysNet(todaysTransactions))

// todaysTransactions.Pizza = 40

console.log(todaysTransactions['Dave'])

//////////

interface Student {
    [key: string]: number | string | number[] | undefined
    name: string,
    GPA: number,
    classes?: number[]
}

const student1: Student = {
    name: "Plus",
    GPA: 3.5,
    classes: [100, 200]
}

console.log(student1.test)

for (const key in student1) {
    console.log(`${key}: ${student1[key]}`)
}

Object.keys(student1).map(key => {
    console.log(student1[key as keyof Student])
})

const logStudentKey = (student: Student, key: keyof Student): void => {
    console.log(`Student ${key}: ${student[key]}`)
}

logStudentKey(student1, 'name')


// interface Incomes {
//     [key: 'salary']: number
// }

type Streams = 'salary' | 'bonus' | 'sidehustle'

type Incomes = Record<Streams, number>

const monthlyIncomes: Incomes = {
    salary: 500,
    bonus: 100,
    sidehustle: 250
}

for (const revenue in monthlyIncomes) {
    console.log(`${revenue}: ${monthlyIncomes[revenue as keyof Incomes]}`)
}
