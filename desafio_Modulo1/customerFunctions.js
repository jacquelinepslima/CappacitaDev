// Customers array
const customers = [
  { firstName: "Lucas", lastName: "da Silva", age: 21 },
  { firstName: "Ana", lastName: "Lima", age: 17 },
  { firstName: "Adriana", lastName: "Menezes", age: 27 },
  { firstName: "Joao", lastName: "Junior", age: 25 }
];

// Filter customers aged 18-26
const filterCustomersByAge = array => array.filter(c => c.age >= 18 && c.age <= 26);

// Display filtered customers
filterCustomersByAge(customers).forEach((c, i) => {
  console.log(`${i + 1}. ${c.firstName} ${c.lastName}, ${c.age} years old`);
});

// Export for use in other modules
module.exports = { filterCustomersByAge };