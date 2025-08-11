class Animal {
    move() {
        console.log("Con vật đang di chuyển");
    }
}
class Dog extends Animal {
    speak() {
        console.log("Gâu gâu");
    }
}
const dog = new Dog();
dog.move(); // "Con vật đang di chuyển" (dùng method bình thường)
dog.speak(); // "Gâu gâu" (abstract method được implement)
