class shape {
    constructor(name) {
        this.name = name;
    }
    getName() {
        return this.name;
    }
}
class Rectangle extends shape {
    constructor(name, witch, height) {
        super(name);
        this.witch = witch;
        this.height = height;
    }
    getsize() {
        console.log(` chiều rộng :${this.witch} , chiều cao : ${this.height} `);
    }
}
const r1 = new Rectangle("hình chữ nhật", 10, 20);
console.log(` tên hình : ${r1.getName()}`);
r1.getsize();
