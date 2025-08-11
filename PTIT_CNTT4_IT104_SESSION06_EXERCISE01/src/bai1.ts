abstract class shape {
    protected name: string;
    constructor(name: string) {
        this.name = name;
    }
    public getName(): string {

        return this.name;
    }
    public abstract getsize(): void;

}
class Rectangle extends shape {
    private witch: number;
    private height: number;
    constructor(name: string, witch: number, height: number) {
        super(name);
        this.witch = witch;
        this.height = height;

    }
    public getsize(): void {
        console.log(` chiều rộng :${this.witch} , chiều cao : ${this.height} `);
    }

}
const r1 = new Rectangle("hình chữ nhật", 10, 20);
console.log(` tên hình : ${r1.getName()}`);
r1.getsize();
