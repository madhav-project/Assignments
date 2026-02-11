// Assignment1 - Data types

//1. Temperature of a city in degrees Celsius: 25.5
let tempInDegreeCelsius: number = 25.5;
console.log(tempInDegreeCelsius);

// 2. Whether a customer has placed an order: true or false
let custOrderStatus: boolean = true;
console.log(custOrderStatus);

//3. Person's phone number: "123-456-7890"
let personPhoneNumber: string = "123-456-7890";
console.log(personPhoneNumber);

// 4. Amount of money in a customer's bank account: 1000.50
let userAccountBalance: number = 1000.50;
console.log(userAccountBalance);

//5. Person's email address: "john.doe@example.com"
let emailAddress: string = "john.doe@example.com";
console.log(emailAddress);

//6. Coordinates of a location (latitude, longitude): 37.7749, -122.4194
// tuple
let cordinatesOfLocation1: [number, number]= [37.7749, -112.4194];
// object
let cordinatesOfLocation2: {latitude:number, longitude:number} ={
    latitude: 37.7749,
    longitude: -112.4194
}
// array
let cordinatesOfLocation3: number[] = [37.7749, -112.4194];

console.log(cordinatesOfLocation1);
console.log(cordinatesOfLocation2);
console.log(cordinatesOfLocation3);

// 7. Person's marital status: true or false
let maritalStatus: boolean = false;
console.log(maritalStatus);

// 8. Person's occupation: "Software Engineer"
let personOccupation: string = "Software Engineer";
console.log(personOccupation);

// 9. Person's favourite colour: "Blue"
let favColor: string = "Blue";
console.log(favColor);

// 10.Current year: 2023
let currentYear: number = 2023;
console.log(currentYear);

// 11.Number of followers on a social media platform: 1,000,000
let followers: any = "1,000,000";
console.log(followers);

// 12.Rating of a movie: 7.5
let movieRating: number = 7.5;
console.log(movieRating);

// 13.Person's blood type: 'A'
let bloodType: string = 'A';
console.log(bloodType);

// 14.Title of a book: "To Kill a Mockingbird"
const bookTitle: string = "To kill a Mockingbird";
console.log(bookTitle);

// 15.Number of employees in a company: 500
let noOfEmployee: number = 500;
console.log(noOfEmployee);

// 16.Time of an event: 2:30 PM
let eventTime: string = "2:30 PM";
console.log(eventTime);

// 17.Name of a country: "United States"
const countryName: string = "United States";
console.log(countryName);

// 18.Person's eye color: "Brown"
let personEyeColor: string = "Brown";
console.log(personEyeColor);

// 19.Person's birthplace: "New York City"
const cityName: string = "New Yord City";
console.log(cityName);

// 20. Distance between two cities: 200.5
let distanceBetweenCities: number = 200.5;
console.log(distanceBetweenCities);
