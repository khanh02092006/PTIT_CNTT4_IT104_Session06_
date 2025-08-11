abstract class Animal {
    public abstract speak(): void; // Chỉ khai báo, không body

    public move(): void { // Method bình thường
        console.log("Con vật đang di chuyển");
    }
}

class Dog extends Animal {
    public speak(): void { // Bắt buộc override
        console.log("Gâu gâu");
    }
}

const dog = new Dog();
dog.move();  // "Con vật đang di chuyển" (dùng method bình thường)
dog.speak(); // "Gâu gâu" (abstract method được implement)
