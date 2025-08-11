
class Book {
    constructor(
        private id: number,
        private title: string,
        private author: string,
        private stock: number,
        private status: string
    ) { }

    public getId(): number {
        return this.id;
    }
    public getTitle(): string {
        return this.title;
    }
    public getAuthor(): string {
        return this.author;
    }
    public getStock(): number {
        return this.stock;
    }
    public getStatus(): string {
        return this.status;
    }

    public setStock(stock: number): void {
        this.stock = stock;
    }
    public setStatus(status: string): void {
        this.status = status;
    }
}

// ====== Lớp Thành viên ======
class Member {
    public lendingBooks: LendBook[] = [];

    constructor(
        private id: number,
        private name: string,
        private contact: string,
        private status: string // "đang hoạt động" | "bị khóa"
    ) { }

    public getId(): number {
        return this.id;
    }
    public getName(): string {
        return this.name;
    }
    public getContact(): string {
        return this.contact;
    }
    public getStatus(): string {
        return this.status;
    }
    public setStatus(status: string): void {
        this.status = status;
    }
}

// ====== Lớp Sách mượn ======
class LendBook {
    constructor(
        public memberId: number,
        public bookId: number,
        public dueDate: Date
    ) { }
}

// ====== Lớp Thư viện ======
class Library {
    public books: Book[] = [];
    public members: Member[] = [];

    public addBook(book: Book): void {
        const exists = this.books.some((b) => b.getId() === book.getId());
        if (exists) {
            console.log(`Sách ID ${book.getId()} đã tồn tại trong thư viện.`);
            return;
        }
        this.books.push(book);
        console.log(`Đã thêm sách "${book.getTitle()}" vào thư viện.`);
    }

    public showBooks(): void {
        if (this.books.length === 0) {
            console.log("Thư viện hiện chưa có sách.");
            return;
        }
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach((b) => {
            console.log(
                `ID: ${b.getId()} | Tiêu đề: ${b.getTitle()} | Tác giả: ${b.getAuthor()} | Số lượng: ${b.getStock()} | Tình trạng: ${b.getStatus()}`
            );
        });
    }
}

//
// ====== DEMO SỬ DỤNG ======
//
const library = new Library();

// Tạo sách
const book1 = new Book(1, "Lập trình JavaScript", "Nguyễn Văn A", 5, "có sẵn");
const book2 = new Book(2, "Học TypeScript", "Trần Thị B", 3, "có sẵn");
const book3 = new Book(3, "Cấu trúc dữ liệu", "Lê Văn C", 2, "có sẵn");

// Thêm sách vào thư viện
library.addBook(book1);
library.addBook(book2);
library.addBook(book3);

// Hiển thị sách
library.showBooks();
