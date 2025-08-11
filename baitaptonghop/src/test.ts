interface IAnimal {
    //thuộc tinnhs 
    name: string; // Tên động vật
    age: number;  // Tuổi động vật
    category: string | number | boolean; // Loại động vật
    //phương thức
    sound(): string;
    getDetails(): string;
    move(): string;
    feed(): string;
}
abstract class Animal implements IAnimal {
    name: string;
    age: number;
    category: string | number | boolean;
    constructor(name: string, age: number, category: string | number | boolean) {
        this.name = name;
        this.age = age;
        this.category = category;
    }
    sound(): string {
        return ``;
    }
    getDetails(): string {
        return ``
    }
    move(): string {
        return ``;
    }
    feed(): string {
        return ``;
    }
}
// class con kế thùa class animal
class Mammal extends Animal {
    private furColor: string;
    constructor(name: string, age: number, furColor: string) {
        super(name, age, furColor);
        this.name = name;
        this.age = age;
        this.furColor = furColor;

    }
    move(): string {
        return ` động vật có vú di chuyển bằng cách đi bộ hoặc chạy.`;
    }
    getFurColor(): string {
        return this.furColor;
    }

}
class Bird extends Animal {
    private wingSpan: number;
    constructor(name: string, age: number, wingSpan: number) {
        super(name, age, wingSpan);
        this.name = name;
        this.age = age;
        this.wingSpan = wingSpan;
    }
    move(): string {
        return ` động vật có cánh di chuyển bằng cách bay.`;
    }
    getwingSpan(): number {
        return this.wingSpan;
    }

}
class Reptile extends Animal {
    private venomous: boolean;
    constructor(name: string, age: number, vernomous: boolean) {
        super(name, age, vernomous);
        this.name = name;
        this.age = age;
        this.venomous = vernomous;
    }
    move(): string {
        return ` động vật bò sát di chuyển bằng cách bò hoặc trườn.`;
    }
    getVenomous(): boolean {
        return this.venomous;
    }

}
// tính da hình cùng  phương thức triển khai khác nhau
const ammal: Animal[] = [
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


