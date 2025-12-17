// Step 2: Implement the Car class
var Car = /** @class */ (function () {
    function Car(make, model, year) {
        this.make = make;
        this.model = model;
        this.year = year;
    }
    Car.prototype.start = function () {
        console.log("Car engine started");
    };
    return Car;
}());
// Step 3: Create an instance of the Car class
var myCar = new Car("Toyota", "Camry", 2024);
// Step 4: Call the start method
myCar.start();
// Step 5: This code is ready to compile to JavaScript and run
