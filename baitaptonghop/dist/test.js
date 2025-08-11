class Animal {
    constructor(name, age, category) {
        this.name = name;
        this.age = age;
        this.category = category;
    }
    sound() {
        return ``;
    }
    getDetails() {
        return ``;
    }
    move() {
        return ``;
    }
    feed() {
        return ``;
    }
}
// class con kế thùa class animal
class Mammal extends Animal {
    constructor(name, age, furColor) {
        super(name, age, furColor);
        this.name = name;
        this.age = age;
        this.furColor = furColor;
    }
    move() {
        return ` động vật có vú di chuyển bằng cách đi bộ hoặc chạy.`;
    }
    getFurColor() {
        return this.furColor;
    }
}
class Bird extends Animal {
    constructor(name, age, wingSpan) {
        super(name, age, wingSpan);
        this.name = name;
        this.age = age;
        this.wingSpan = wingSpan;
    }
    move() {
        return ` động vật có cánh di chuyển bằng cách bay.`;
    }
    getwingSpan() {
        return this.wingSpan;
    }
}
class Reptile extends Animal {
    constructor(name, age, vernomous) {
        super(name, age, vernomous);
        this.name = name;
        this.age = age;
        this.venomous = vernomous;
    }
    move() {
        return ` động vật bò sát di chuyển bằng cách bò hoặc trườn.`;
    }
    getVenomous() {
        return this.venomous;
    }
}
// tính da hình cùng  phương thức triển khai khác nhau
const ammal = [
    new Bird("Sparrow", 2, 25),
    new Mammal("Elephant", 10, "Gray"),
    new Reptile("Cobra", 5, true)
];
ammal.forEach(animal => {
    console.log(`Tên: ${animal.name}, Tuổi: ${animal.age}, Loại: ${animal.category}`);
    console.log(`Di chuyển: ${animal.move()}`);
    console.log(`Âm thanh: ${animal.sound()}`);
    console.log('-------------------');
    // thông tin di chuyển của từng loài
});
console.log(Animal[2].getDetails());
