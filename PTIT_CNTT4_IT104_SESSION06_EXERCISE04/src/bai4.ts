interface Geometry {
    calculateArea(): number;        // Tính diện tích
    calculatePerimeter(): number;   // Tính chu vi
}
class Circle implements Geometry {
    private radius: number;

    constructor(radius: number) {
        this.radius = radius;
    }
    public calculateArea(): number {
        return Math.PI * Math.pow(this.radius, 2);
    }

    public calculatePerimeter(): number {
        return 2 * Math.PI * this.radius;
    }

}
class Rectangle implements Geometry {
    private witdth: number;
    private height: number;
    constructor(witdth: number, height: number) {
        this.witdth = witdth;
        this.height = height;
    }
    public calculateArea(): number {
        return this.witdth * this.height;
    }
    public calculatePerimeter(): number {
        return 2 * (this.witdth + this.height);
    }

}
const Circle1 = new Circle(5);
console.log(`Diện tích hình tròn: ${Circle1.calculateArea().toFixed(2)} cm²`);
console.log(`Chu vi hình tròn: ${Circle1.calculatePerimeter().toFixed(2)} cm`);
const Rectangle1 = new Rectangle(4, 6);
