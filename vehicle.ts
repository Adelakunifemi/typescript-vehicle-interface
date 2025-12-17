// Step 1: Define the Vehicle interface
interface Vehicle {
    make: string;
    model: string;
    year: number;
    start(): void;
}

// Step 2: Implement the Car class
class Car implements Vehicle {
    make: string;
    model: string;
    year: number;

    constructor(make: string, model: string, year: number) {
        this.make = make;
        this.model = model;
        this.year = year;
    }

    start(): void {
        console.log("Car engine started");
    }
}

// Step 3: Create an instance of the Car class
const myCar = new Car("Toyota", "Camry", 2024);

// Step 4: Call the start method
myCar.start();

// Step 5: This code is ready to compile to JavaScript and run