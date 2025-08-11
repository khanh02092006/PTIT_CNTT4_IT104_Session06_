abstract class Job {
    protected type: string;
    constructor(type: string) {
        this.type = type;
    }
    public getType(): string {
        return `Loại công việc: ${this.type}`;
    }
    public abstract calculateSalary(): number;
}

class ParttimeJob extends Job {
    private workingHour: number;
    constructor(workingHour: number) {
        super("Parttime");
        this.workingHour = workingHour;
    }
    public calculateSalary(): number {
        return 30000 * this.workingHour;
    }
}

class FulltimeJob extends Job {
    constructor() {
        super("Fulltime");
    }
    public calculateSalary(): number {
        return 10000000;
    }
}

const partTime = new ParttimeJob(120);
const fullTime = new FulltimeJob();

console.log(partTime.getType());
console.log(`Lương: ${partTime.calculateSalary().toLocaleString()} VND`);

console.log(fullTime.getType());
console.log(`Lương: ${fullTime.calculateSalary().toLocaleString()} VND`);