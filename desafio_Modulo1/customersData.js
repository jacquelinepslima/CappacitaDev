// Array of customers with detailed information
const customers = [
   { firstName: "Lucas", lastName: "da Silva", age: 21, gender: "Male", plan: "full", waitingPeriod: false, acquisitionDate: "2019-01-12" },
   { firstName: "Ana", lastName: "Lima", age: 17, gender: "Female", plan: "medium", waitingPeriod: false, acquisitionDate: "2019-03-17" },
   { firstName: "Adriana", lastName: "Menezes", age: 27, gender: "Female", plan: "full", waitingPeriod: true, acquisitionDate: "2020-09-14" },
   { firstName: "Jose", lastName: "Nunes", age: 18, gender: "Male", plan: "full", waitingPeriod: true, acquisitionDate: "2020-08-11" },
   { firstName: "Tereza", lastName: "Cassimiro", age: 24, gender: "Female", plan: "full", waitingPeriod: true, acquisitionDate: "2020-09-01" },
   { firstName: "Fabio", lastName: "Junior", age: 20, gender: "Male", plan: "full", waitingPeriod: true, acquisitionDate: "2020-09-14" },
   { firstName: "Jacqueline", lastName: "Lima", age: 26, gender: "Female", plan: "full", waitingPeriod: true, acquisitionDate: "2020-11-12" }
];

// Export for use in other modules or bot logic
module.exports = { customers };