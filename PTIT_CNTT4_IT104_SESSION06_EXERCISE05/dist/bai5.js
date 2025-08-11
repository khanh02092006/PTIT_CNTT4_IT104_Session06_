class Vehicle {
    constructor(speed) {
        this.speed = speed;
    }
    speedUp(amount) {
        this.speed += amount;
        console.log(` tăng tốc +${amount} km/h, tốc độ hiện tại: ${this.speed} km/h`);
    }
    slowDown(amount) {
        this.speed -= amount;
        if (this.speed < 0) {
            this.speed = 0; // Tốc độ không thể âm
        }
        console.log(` giảm tốc -${amount} km/h, tốc độ hiện tại: ${this.speed} km/h`);
    }
    stop() {
        this.speed = 0;
        console.log(`Dừng lại, tốc độ hiện tại: ${this.speed} km/h`);
    }
}
const vehicle = new Vehicle(50);
vehicle.speedUp(20); // Tăng tốc +20 km/h, tốc độ hiện tại: 70 km/h
vehicle.slowDown(30); // Giảm tốc -30 km/h, tốc độ hiện
vehicle.slowDown(50); // Giảm tốc -50 km/h, tốc độ hiện
vehicle.stop(); // Dừng lại, tốc độ hiện tại: 0 km/h
