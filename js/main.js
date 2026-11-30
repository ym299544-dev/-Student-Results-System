
class Student {

    // Private Fields
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {

        if (!name || name.trim() === "") {
            throw new Error("من فضلك أدخل اسم الطالب");
        }

        this.name = name.trim();

        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    // Grade 1 Setter and Getter
    set grade1(value) {

        if (value === "" || value === null ||
            !Number.isFinite(Number(value))) {
            throw new Error("درجة المادة الأولى مطلوبة ويجب أن تكون رقماً");
        }

        const grade = Number(value);

        if (grade < 0 || grade > 100) {
            throw new Error("درجة المادة الأولى يجب أن تكون بين 0 و100");
        }

        this.#grade1 = grade;
    }

    get grade1() {
        return this.#grade1;
    }

    // Grade 2 Setter and Getter
    set grade2(value) {

        if (value === "" || value === null ||
            !Number.isFinite(Number(value))) {
            throw new Error("درجة المادة الثانية مطلوبة ويجب أن تكون رقماً");
        }

        const grade = Number(value);

        if (grade < 0 || grade > 100) {
            throw new Error("درجة المادة الثانية يجب أن تكون بين 0 و100");
        }

        this.#grade2 = grade;
    }

    get grade2() {
        return this.#grade2;
    }

    // Grade 3 Setter and Getter
    set grade3(value) {

        if (value === "" || value === null ||
            !Number.isFinite(Number(value))) {
            throw new Error("درجة المادة الثالثة مطلوبة ويجب أن تكون رقماً");
        }

        const grade = Number(value);

        if (grade < 0 || grade > 100) {
            throw new Error("درجة المادة الثالثة يجب أن تكون بين 0 و100");
        }

        this.#grade3 = grade;
    }

    get grade3() {
        return this.#grade3;
    }

    // Attendance Setter and Getter
    set attendance(value) {

        if (value === "" || value === null ||
            !Number.isFinite(Number(value))) {
            throw new Error("نسبة الحضور مطلوبة ويجب أن تكون رقماً");
        }

        const attendanceValue = Number(value);

        if (attendanceValue < 0 || attendanceValue > 100) {
            throw new Error("نسبة الحضور يجب أن تكون بين 0 و100");
        }

        this.#attendance = attendanceValue;
    }

    get attendance() {
        return this.#attendance;
    }

    // Calculate Average
    getAverage() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }
}

// Students Array
const studentsList = [];

// Get HTML Elements
const studentNameInput = document.getElementById("studentName");
const grade1Input = document.getElementById("grade1");
const grade2Input = document.getElementById("grade2");
const grade3Input = document.getElementById("grade3");
const attendanceInput = document.getElementById("attendance");

const addStudentBtn = document.getElementById("addStudentBtn");
const graceBtn = document.getElementById("graceBtn");

const errorBox = document.getElementById("errorBox");
const studentsContainer = document.getElementById("studentsList");
const reportBox = document.getElementById("reportBox");

// Clear Inputs
function clearInputs() {
    studentNameInput.value = "";
    grade1Input.value = "";
    grade2Input.value = "";
    grade3Input.value = "";
    attendanceInput.value = "";
}

// Protect Student Name When Displaying
function escapeHTML(value) {
    return String(value).replace(/[&<>"']/g, function(character) {
        const characters = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        };

        return characters[character];
    });
}

// Display Students
function displayStudents() {

    if (studentsList.length === 0) {
        studentsContainer.innerHTML =
            '<p class="empty-message">لم يتم إضافة أي طالب حتى الآن.</p>';
        return;
    }

    studentsContainer.innerHTML = studentsList.map((student, index) => {

        return `
            <div class="student-item">
                <h5>${index + 1}. ${escapeHTML(student.name)}</h5>

                <p>المادة الأولى: ${student.grade1}</p>
                <p>المادة الثانية: ${student.grade2}</p>
                <p>المادة الثالثة: ${student.grade3}</p>
                <p>نسبة الحضور: ${student.attendance}%</p>

                <strong>
                    متوسط الدرجات: ${student.getAverage().toFixed(2)}
                </strong>
            </div>
        `;

    }).join("");
}

// Add Student Button
addStudentBtn.addEventListener("click", function() {

    try {

        errorBox.textContent = "";
        errorBox.classList.add("d-none");

        const student = new Student(
            studentNameInput.value,
            grade1Input.value,
            grade2Input.value,
            grade3Input.value,
            attendanceInput.value
        );

        studentsList.push(student);

        displayStudents();
        clearInputs();

        reportBox.innerHTML =
            '<p class="empty-message">أضيف طالب جديد، أعيدي تفعيل اللجنة لتحديث التقرير.</p>';

    } catch (error) {

        errorBox.textContent = error.message;
        errorBox.classList.remove("d-none");

    }

});

// Grace Committee Button
graceBtn.addEventListener("click", function() {

    errorBox.textContent = "";
    errorBox.classList.add("d-none");

    const strugglingStudents = studentsList.filter(student => {

        const average = student.getAverage();

        return average >= 40 && average <= 49;

    });

    if (strugglingStudents.length === 0) {

        reportBox.innerHTML = `
            <div class="alert alert-info">
                <h4>تقرير لجنة الرأفة</h4>
                <p>عدد الطلاب المتعثرين: 0</p>
                <p>لا يوجد طلاب تنطبق عليهم شروط لجنة الرأفة.</p>
            </div>
        `;

        return;
    }

    const studentsAfterGrace = strugglingStudents.map(student => {

        return {
            name: student.name,
            oldAverage: student.getAverage(),
            newAverage: student.getAverage() + 5
        };

    });

    const totalAverages = studentsAfterGrace.reduce((total, student) => {
        return total + student.newAverage;
    }, 0);

    const generalAverage =
        totalAverages / studentsAfterGrace.length;

    reportBox.innerHTML = `

        <div class="alert alert-success">

            <h4>التقرير النهائي للجنة الرأفة</h4>

            <p>
                عدد الطلاب المتعثرين:
                ${studentsAfterGrace.length}
            </p>

            <h5>أسماء الطلاب ودرجاتهم:</h5>

            ${studentsAfterGrace.map(student => `

                <div class="report-item">

                    <strong>${escapeHTML(student.name)}</strong>

                    <p>
                        المتوسط قبل الرأفة:
                        ${student.oldAverage.toFixed(2)}
                    </p>

                    <p>
                        المتوسط بعد الرأفة:
                        ${student.newAverage.toFixed(2)}
                    </p>

                </div>

            `).join("")}

            <hr>

            <h5>
                المتوسط العام بعد الرأفة:
                ${generalAverage.toFixed(2)}
            </h5>

        </div>
    `;

});
