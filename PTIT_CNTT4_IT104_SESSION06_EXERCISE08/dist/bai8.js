class Book {
    constructor(id, title, author, stock, status) {
        this.id = id;
        this.title = title;
        this.author = author;
        this.stock = stock;
        this.status = status;
    }
    getId() {
        return this.id;
    }
    getTitle() {
        return this.title;
    }
    getAuthor() {
        return this.author;
    }
    getStock() {
        return this.stock;
    }
    getStatus() {
        return this.status;
    }
    setStock(stock) {
        this.stock = stock;
    }
    setStatus(status) {
        this.status = status;
    }
}
// ====== Lớp Thành viên ======
class Member {
    constructor(id, name, contact, status // "đang hoạt động" | "bị khóa"
    ) {
        this.id = id;
        this.name = name;
        this.contact = contact;
        this.status = status;
        this.lendingBooks = [];
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
    getContact() {
        return this.contact;
    }
    getStatus() {
        return this.status;
    }
    setStatus(status) {
        this.status = status;
    }
}
// ====== Lớp Sách mượn ======
class LendBook {
    constructor(memberId, bookId, dueDate) {
        this.memberId = memberId;
        this.bookId = bookId;
        this.dueDate = dueDate;
    }
}
// ====== Lớp Thư viện ======
class Library {
    constructor() {
        this.books = [];
        this.members = [];
    }
    addBook(book) {
        const exists = this.books.some((b) => b.getId() === book.getId());
        if (exists) {
            console.log(`Sách ID ${book.getId()} đã tồn tại trong thư viện.`);
            return;
        }
        this.books.push(book);
        console.log(`Đã thêm sách "${book.getTitle()}" vào thư viện.`);
    }
    showBooks() {
        if (this.books.length === 0) {
            console.log("Thư viện hiện chưa có sách.");
            return;
        }
        console.log("Danh sách sách trong thư viện:");
        this.books.forEach((b) => {
            console.log(`ID: ${b.getId()} | Tiêu đề: ${b.getTitle()} | Tác giả: ${b.getAuthor()} | Số lượng: ${b.getStock()} | Tình trạng: ${b.getStatus()}`);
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
