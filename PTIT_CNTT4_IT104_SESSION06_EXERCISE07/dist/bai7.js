class Student {
    constructor(id, name) {
        this.id = id;
        this.name = name;
    }
    getId() {
        return this.id;
    }
    getName() {
        return this.name;
    }
    setId(newId) {
        this.id = newId;
    }
    setName(newName) {
        this.name = newName;
    }
}
const allStudents = [];
class Classroom {
    constructor() {
        this.students = [];
    }
    showStudents() {
        if (this.students.length === 0) {
            console.log("Không có học sinh nào trong classroom");
        }
        else {
            console.log("Danh sách học sinh trong classroom:");
            this.students.forEach((student) => {
                console.log(`ID: ${student.getId()}, Name: ${student.getName()}`);
            });
        }
    }
    addStudent(student) {
        const existed = this.students.some((s) => s.getId() === student.getId());
        if (!existed) {
            this.students.push(student);
        }
        else {
            console.log(`Học sinh ID ${student.getId()} đã có trong lớp.`);
        }
    }
    filterStudentsById(id) {
        return this.students.filter((student) => student.getId() === id);
    }
    // Lấy từ allStudents -> đưa vào lớp -> xóa khỏi allStudents
    addStudentInClass(id) {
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
    removeStudent(id) {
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
    editStudent(id, data) {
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
