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

    public getName(): string {
        return this.name;
    }

    public setId(newId: number): void {
        this.id = newId;
    }

    public setName(newName: string): void {
        this.name = newName;
    }
}

const allStudents: Student[] = [];

class Classroom {
    private students: Student[] = [];

    public showStudents(): void {
        if (this.students.length === 0) {
            console.log("Không có học sinh nào trong classroom");
        } else {
            console.log("Danh sách học sinh trong classroom:");
            this.students.forEach((student) => {
                console.log(`ID: ${student.getId()}, Name: ${student.getName()}`);
            });
        }
    }

    public addStudent(student: Student): void {
        const existed = this.students.some((s) => s.getId() === student.getId());
        if (!existed) {
            this.students.push(student);
        } else {
            console.log(`Học sinh ID ${student.getId()} đã có trong lớp.`);
        }
    }

    public filterStudentsById(id: number): Student[] {
        return this.students.filter((student) => student.getId() === id);
    }

    // Lấy từ allStudents -> đưa vào lớp -> xóa khỏi allStudents
    public addStudentInClass(id: number): void {
        const idx = allStudents.findIndex((s) => s.getId() === id);
        if (idx === -1) {
            console.log(`Học sinh với ID ${id} không tồn tại trong danh sách toàn trường.`);
            return;
        }

        const student = allStudents[idx];

        if (this.students.some((s) => s.getId() === student.getId())) {
            console.log(`Học sinh với ID ${student.getId()} đã có trong lớp.`);
            return;
        }

        this.students.push(student);
        allStudents.splice(idx, 1);
    }

    // Xóa khỏi lớp và (nếu chưa có) trả về allStudents
    public removeStudent(id: number): void {
        const idx = this.students.findIndex((s) => s.getId() === id);
        if (idx === -1) {
            console.log(`Không tìm thấy học sinh ID ${id} trong lớp để xóa.`);
            return;
        }

        const [removed] = this.students.splice(idx, 1);
        const existInAll = allStudents.some((s) => s.getId() === removed.getId());
        if (!existInAll) {
            allStudents.push(removed);
        }
        console.log(`Đã loại học sinh ID ${id} khỏi lớp và đưa về danh sách toàn trường.`);
    }

    // Sửa tên và/hoặc ID học sinh trong lớp (tránh trùng ID trong lớp/toàn trường)
    public editStudent(id: number, data: { name?: string; newId?: number }): void {
        const student = this.students.find((s) => s.getId() === id);
        if (!student) {
            console.log(`Không tìm thấy học sinh ID ${id} trong lớp để sửa.`);
            return;
        }

        if (data.newId !== undefined && data.newId !== student.getId()) {
            const conflictInClass = this.students.some((s) => s.getId() === data.newId);
            const conflictInAll = allStudents.some((s) => s.getId() === data.newId);
            if (conflictInClass || conflictInAll) {
                console.log(`Không thể đổi ID sang ${data.newId} vì đã tồn tại trong hệ thống.`);
                return;
            }
            student.setId(data.newId);
        }

        if (data.name !== undefined) {
            student.setName(data.name);
        }

        console.log(`Đã cập nhật thông tin học sinh ID ${student.getId()}.`);
    }

}
const class1 = new Classroom();
const class2 = new Classroom();
allStudents.push(new Student(1, "Nguyễn Văn A"));
allStudents.push(new Student(2, "Trần Thị B"));
allStudents.push(new Student(3, "Lê Văn C"));
allStudents.push(new Student(4, "Phạm Thị D"));
allStudents.push(new Student(5, "Vũ Văn E"));
allStudents.push(new Student(6, "Đỗ Thị F"));
class1.addStudent(allStudents[0]);
class1.addStudent(allStudents[1]);
class2.addStudent(allStudents[2]);
class2.addStudent(allStudents[3]);
class2.addStudent(allStudents[4]);
class2.addStudent(allStudents[5]);
class1.showStudents(); 
