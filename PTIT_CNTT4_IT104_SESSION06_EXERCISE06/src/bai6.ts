class Student {
    private id: number;
    private name: string;
    constructor(id: number, name: string) {
        this.id = id;
        this.name = name;
    }
    public getId(): number {
        return this.id;
    }
    public getname(): string {
        return this.name;
    }

}

const allStudents: Student[] = [];
class Classroom {
    private students: Student[] = [];
    public shoewStudents(): void {
        if (this.students.length === 0) {
            console.log(" không có học sinh nào trong classroom ");
        } else {
            console.log(" danh sách học sinh trongh classroom:");
            this.students.forEach(Student => {
                console.log(`ID: ${Student.getId()}, Name: ${Student.getname()}`);
            })
        }
    }
    public addstudent(student: Student): void {
        this.students.push(student);
    }
    public filterStudentsById(id: number): Student[] {
        return this.students.filter(Student => Student.getId() === id);
    }
    public addAllStudents(students: Student[]): void {
        const index = allStudents.findIndex(s => s.getId() === students[0].getId());
        if (index === 1) {
            allStudents.push(...students);
            allStudents.splice(index, 1);

        } else {
            console.log(`Học sinh với ID ${students[0].getId()} đã tồn tại trong danh sách toàn trường.`);
        }
    }

}
allStudents.push(new Student(1, "Nguyễn Văn A"));
allStudents.push(new Student(2, "Trần Thị B"));
allStudents.push(new Student(3, "Lê Văn C"));
allStudents.push(new Student(4, "Phạm Thị D"));
allStudents.push(new Student(5, "Vũ Văn E"));
allStudents.push(new Student(6, "Đỗ Thị F"));
const class1 = new Classroom();
const class2 = new Classroom();

class1.addstudent(allStudents[0])
class1.addstudent(allStudents[1]);
class2.addstudent(allStudents[2]);
class2.addstudent(allStudents[3]);
class2.addstudent(allStudents[4]);
class2.addstudent(allStudents[5]);

class1.shoewStudents(); // Hiển thị danh sách học sinh trong lớp 1
class2.shoewStudents(); // Hiển thị danh sách học sinh trong lớp 2

