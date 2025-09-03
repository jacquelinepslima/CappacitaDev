# CappacitaDev – Module 1 Challenge

This repository contains the **Module 1 challenge** from the **Altu platform**, which teaches how to create chatbots using JavaScript. The goal is to manipulate customer data and filter it based on specific criteria, such as age and subscription plan.

## Repository Structure

```
CappacitaDev/
│
├─ desafio_Modulo1/
│ ├─ customersData.js # Array of customers with detailed information
│ ├─ customerFunctions.js # Functions to filter and manipulate customers
│
└─ README.md # Project documentation
```

## File Contents

### customersData.js

Array of objects with the following attributes:

- `firstName`, `lastName`, `age`, `gender`, `plan`, `waitingPeriod`, `acquisitionDate`

Example customer object:

```js
{
  firstName: "Lucas",
  lastName: "da Silva",
  age: 21,
  gender: "Male",
  plan: "full",
  waitingPeriod: false,
  acquisitionDate: "2019-01-12"
}
```

### customerFunctions.js

Available functions:

filterCustomersByAge(array)
Returns customers aged between 18 and 26.

printCustomers(array)
Prints customers to the console in a readable format (optional for local testing).

Example usage:

```js
const { customers } = require('./desafio_Modulo1/customersData');
const { filterCustomersByAge, printCustomers } = require('./desafio_Modulo1/customerFunctions');

const filteredCustomers = filterCustomersByAge(customers);
printCustomers(filteredCustomers);
```

Console output:
```sql
1. Lucas da Silva, 21 years old, plan: full
2. Jose Nunes, 18 years old, plan: full
3. Tereza Cassimiro, 24 years old, plan: full
4. Fabio Junior, 20 years old, plan: full
5. Jacqueline Lima, 26 years old, plan: full
```


### How to use in Altu
- Create a bot in the Altu platform.
- Import or paste the code from customersData.js and customerFunctions.js.
- Call filterCustomersByAge(customers) to get the filtered list.
Integrate the results into your bot’s message flow as needed.

### Notes
- Files are separated to maintain modularity between data and logic.
- Dates are in YYYY-MM-DD format for easier handling.
- console.log is only for local testing and can be removed when using in the bot.

## Author

**@jacquelinepslima** - Developer and Project Maintainer

