class Job {
    constructor(type) {
        this.type = type;
    }
    getType() {
        return `Loại công việc: ${this.type}`;
    }
}
class ParttimeJob extends Job {
    constructor(workingHour) {
        super("Parttime");
        this.workingHour = workingHour;
    }
    calculateSalary() {
        return 30000 * this.workingHour;
    }
}
class FulltimeJob extends Job {
    constructor() {
        super("Fulltime");
    }
    calculateSalary() {
        return 10000000;
    }
}
const partTime = new ParttimeJob(120);
const fullTime = new FulltimeJob();
console.log(partTime.getType());
console.log(`Lương: ${partTime.calculateSalary().toLocaleString()} VND`);
console.log(fullTime.getType());
console.log(`Lương: ${fullTime.calculateSalary().toLocaleString()} VND`);
