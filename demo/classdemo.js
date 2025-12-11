class Student {
    constructor(name, dept) 
    {
        this.name = name;
        this.dept = dept;
    }
    dispaly()
    {
        console.log(Student: ${this.name}, Department: ${this.dept});
    }
}
const student1 = new Student("Sanjai","EIE");
student1.dispaly();
const student2 = new Student("vipin","EIE");
student2.dispaly();