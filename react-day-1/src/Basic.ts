// Type Definitions
interface Person {
  name: string;
  age: number;
  country: string;
}

interface Product {
  id: number;
  title: string;
  description?: string;
  rating?: number;
}

interface ProductResponse {
  products: Product[];
  total: number;
  skip: number;
  limit: number;
}

// Logical Short-Circuiting
function getName(name: string): string {
  return name;
}

let a: boolean = false;
let b: boolean = false;

console.log(a || getName("Sangam Mukherjee"));

// Template Literals
let name1: string = "John";
let name2: string = "Doe";

console.log(name1 + " " + name2, `${name1} ${name2}`);

// Ternary Operator
const showRecipeOne: boolean = false;

function getRecipeOneName(recipeName: string): string {
  return recipeName;
}

function getRecipeTwoName(recipeName: string): string {
  return recipeName;
}

if (showRecipeOne) {
  console.log(getRecipeOneName("Pizza"));
} else {
  console.log(getRecipeTwoName("Coke"));
}

showRecipeOne
  ? console.log(getRecipeOneName("Pizza"))
  : console.log(getRecipeTwoName("Coke"));

// Object Shorthand & Destructuring
const id: number = 1;
const productName: string = "Product Apple Watch";
const rating: number = 5;

const product: Product = {
  id,
  productName, // Handled as custom key in plain JS, typed via extend if needed
  rating,
} as unknown as Product;

console.log(product);

const product2 = {
  description: "Product 2 description",
  id,
  productName,
  rating,
};

const { description }: { description: string } = product2;
console.log(description);

// Array Destructuring
const array: number[] = [1, 2, 3, 4];

let getArrayFirstValue: number = array[0];
let getArraySecondValue: number = array[1];

console.log(getArrayFirstValue, getArraySecondValue);

const [
  arrayFirstElement,
  arraySecondElement,
  arrayThirdElement,
  arrayFourthElement,
] = array;

console.log(
  arrayFirstElement,
  arraySecondElement,
  arrayThirdElement,
  arrayFourthElement
);

// Default Parameters, Spread & Rest Operators
function mulOfTwoNumbers(num1: number = 1, num2: number = 2): number {
  console.log(num1, num2);
  return num1 * num2;
}

console.log(mulOfTwoNumbers(10));

const array2: number[] = [2, 3, 4];
const array3: number[] = [10, 11, 12];

console.log([999, ...array2, 90, ...array3, 10000]);

function getInfo(a: number, ...c: number[]): string {
  console.log(a, c);
  return "Sangam Mukherjee";
}

console.log(getInfo(1, 2, 3, 4, 5, 5, 6, 6, 7, 4, 2, 2, 2));

// Array Methods: map, filter, find, some, every, includes, indexOf, findIndex
const personsArray: Person[] = [
  {
    name: "Person 01",
    age: 45,
    country: "USA",
  },
  {
    name: "Person 1",
    age: 30,
    country: "USA",
  },
  {
    name: "Person 2",
    age: 40,
    country: "RUSSIA",
  },
  {
    name: "Person 3",
    age: 50,
    country: "INDIA",
  },
];

let getAllNames: string[] = personsArray.map(
  (singlePerson: Person, index: number): string => {
    console.log(singlePerson, index);
    return `${singlePerson.name} age is ${singlePerson.age}`;
  }
);

console.log(getAllNames);

let getPersonFromUSA: Person | undefined = personsArray.find(
  (singlePerson: Person): boolean => {
    return singlePerson.country === "USA";
  }
);

console.log(getPersonFromUSA);

let getAllPersonsFromUSA: Person[] = personsArray.filter(
  (singlePerson: Person): boolean => {
    return singlePerson.country === "USA";
  }
);

console.log(getAllPersonsFromUSA);

let checkSomeArrayMethodWithExample: boolean = personsArray.some(
  (singlePerson: Person): boolean => {
    return singlePerson.age > 40;
  }
);

console.log(checkSomeArrayMethodWithExample);

let checkEveryArrayMethodWithExample: boolean = personsArray.every(
  (singlePerson: Person): boolean => {
    return singlePerson.age > 25;
  }
);

console.log(checkEveryArrayMethodWithExample);

const fruitsArray: string[] = ["apple", "banana", "orange"];

console.log(fruitsArray.includes("sangam"), fruitsArray.indexOf("sangam"));

let getIndexOfPersonWhoISFromRussia: number = personsArray.findIndex(
  (singlePerson: Person): boolean => {
    return singlePerson.country === "JAPAN";
  }
);

console.log(getIndexOfPersonWhoISFromRussia);

// Async Fetch & DOM Manipulation
const getListOfproductsElement = document.querySelector(
  ".list-of-products"
) as HTMLElement | null;

function renderProducts(getProducts: Product[]): void {
  if (getListOfproductsElement) {
    getListOfproductsElement.innerHTML = getProducts
      .map((singleProductItem: Product) => `<p>${singleProductItem.title}</p>`)
      .join(" ");
  }
}

async function fetchListOfProducts(): Promise<void> {
  try {
    const apiResponse: Response = await fetch("https://dummyjson.com/products", {
      method: "GET",
    });

    const result: ProductResponse = await apiResponse.json();

    console.log(result);

    if (result?.products?.length > 0) {
      renderProducts(result.products);
    }
  } catch (e: unknown) {
    console.log(e);
  }
}

fetchListOfProducts();