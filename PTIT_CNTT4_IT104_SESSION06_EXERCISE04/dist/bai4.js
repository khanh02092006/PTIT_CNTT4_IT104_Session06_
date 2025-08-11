class Circle {
    constructor(radius) {
        this.radius = radius;
    }
    calculateArea() {
        return Math.PI * Math.pow(this.radius, 2);
    }
    calculatePerimeter() {
        return 2 * Math.PI * this.radius;
    }
}
class Rectangle {
    constructor(witdth, height) {
        this.witdth = witdth;
        this.height = height;
    }
    calculateArea() {
        return this.witdth * this.height;
    }
    calculatePerimeter() {
        return 2 * (this.witdth + this.height);
    }
}
const Circle1 = new Circle(5);
console.log(`Diện tích hình tròn: ${Circle1.calculateArea().toFixed(2)} cm²`);
console.log(`Chu vi hình tròn: ${Circle1.calculatePerimeter().toFixed(2)} cm`);
const Rectangle1 = new Rectangle(4, 6);
