interface Course {
    name: string;
    duration: number;
    students: string[];
}

class OnlineCourse  implements Course {
    name: string;
    duration: number;
    students: string[] = [];

    constructor(name: string, duration: number) {
        this.name = name;
        this.duration = duration;
    }

    registerStudent(student: string): void {
        if (!this.isStudentRegistered(student)) {
            this.students.push(student);
            console.log(`Студент ${student} успішно зареєстрований на курс "${this.name}"`);
        } else {
            console.log(`Студент ${student} вже зареєстрований`);
        }
    }

    isStudentRegistered(student: string): boolean {
        return this.students.includes(student);
    }
}

class CourseManager {
    private courses: Course[] = [];

    addCourse(course: Course): void {
        this.courses.push(course);
        console.log(`Курс "${course.name}" додано до менеджера.`);
    }

    removeCourse(courseName: string): void {
        const initialLength = this.courses.length;
        this.courses = this.courses.filter(c => c.name !== courseName);
        if (this.courses.length < initialLength) {
            console.log(`Курс "${courseName}" видалено.`);
        } else {
            console.log(`Курс "${courseName}" не знайдено.`);
        }
    }

    findCourse(courseName: string): Course | undefined {
        return this.courses.find(c => c.name === courseName);
    }

    listCourses(): void {
        console.log("\n--- Список курсів та зареєстрованих студентів ---");
        this.courses.forEach(course => {
            console.log(`Курс: ${course.name} (${course.duration} годин)`);
            if (course.students.length > 0) {
                console.log(`  Студенти: ${course.students.join(', ')}`);
            } else {
                console.log("  На цей курс ще ніхто не зареєстрований.");
            }
        });
        console.log("-------------------------------------------------");
    }

}

const courseManager = new CourseManager();
const tsCourse = new OnlineCourse("TypeScript для початківців", 40);
const reactCourse = new OnlineCourse("React.js Advanced", 60);

courseManager.addCourse(tsCourse);
courseManager.addCourse(reactCourse);

tsCourse.registerStudent("Олексій");
tsCourse.registerStudent("Андрій");

reactCourse.registerStudent("Евгеній");
reactCourse.registerStudent("Максим");

courseManager.listCourses();

courseManager.removeCourse("React.js Advanced");

courseManager.listCourses();