// ============================================================
//  الخطوة 2: كلاس Student مع الكبسلة وحماية البيانات
// ============================================================
class Student {
    // ---- الحقول المخفية (Private Fields) ----
    #name;
    #grade1;
    #grade2;
    #grade3;
    #attendance;

    constructor(name, grade1, grade2, grade3, attendance) {
        // استخدام الـ setters لتمرير البيانات عبر "حارس الأمان"
        this.name = name;
        this.grade1 = grade1;
        this.grade2 = grade2;
        this.grade3 = grade3;
        this.attendance = attendance;
    }

    // ---- Getters ----
    get name() {
        return this.#name;
    }
    get grade1() {
        return this.#grade1;
    }
    get grade2() {
        return this.#grade2;
    }
    get grade3() {
        return this.#grade3;
    }
    get attendance() {
        return this.#attendance;
    }

    // ---- Setters (حارس الأمان) ----
    set name(value) {
        if (!value || value.trim() === "") {
            throw new Error("⚠️ خطأ: اسم الطالب لا يمكن أن يكون فارغاً!");
        }
        this.#name = value.trim();
    }

    set grade1(value) {
        this.#validateGrade(value, "المادة الأولى");
        this.#grade1 = Number(value);
    }

    set grade2(value) {
        this.#validateGrade(value, "المادة الثانية");
        this.#grade2 = Number(value);
    }

    set grade3(value) {
        this.#validateGrade(value, "المادة الثالثة");
        this.#grade3 = Number(value);
    }

    set attendance(value) {
        this.#validateGrade(value, "نسبة الحضور");
        this.#attendance = Number(value);
    }

    // ---- دالة التحقق الخاصة ----
    #validateGrade(value, fieldName) {
        if (value === "" || value === null || value === undefined || isNaN(value)) {
            throw new Error(`⚠️ خطأ: حقل "${fieldName}" لا يمكن أن يكون فارغاً! يرجى إدخال رقم بين 0 و 100.`);
        }
        const num = Number(value);
        if (num < 0 || num > 100) {
            throw new Error(`⚠️ خطأ: قيمة "${fieldName}" يجب أن تكون بين 0 و 100! القيمة المُدخلة: ${num}`);
        }
    }

    // ---- حساب المتوسط ----
    getAverage() {
        return (this.#grade1 + this.#grade2 + this.#grade3) / 3;
    }
}


// ============================================================
//  الخطوة 3: التفاعل مع الشاشة واصطياد الأخطاء
// ============================================================

// ---- مصفوفة حفظ الطلاب ----
let studentsList = [];

// ---- الإمساك بعناصر الشاشة ----
const studentNameInput = document.getElementById("studentName");
const grade1Input       = document.getElementById("grade1");
const grade2Input       = document.getElementById("grade2");
const grade3Input       = document.getElementById("grade3");
const attendanceInput   = document.getElementById("attendance");

const addBtn   = document.getElementById("addBtn");
const mercyBtn = document.getElementById("mercyBtn");

const errorBox      = document.getElementById("errorBox");
const studentListBox = document.getElementById("studentListBox");
const reportBox     = document.getElementById("reportBox");


// ---- دالة مساعدة لإظهار الخطأ ----
function showError(message) {
    errorBox.textContent = message;
    errorBox.classList.remove("d-none");
    // إخفاء الخطأ بعد 5 ثوانٍ
    setTimeout(() => {
        errorBox.classList.add("d-none");
        errorBox.textContent = "";
    }, 5000);
}

// ---- دالة مساعدة لتفريغ الحقول ----
function clearInputs() {
    studentNameInput.value = "";
    grade1Input.value = "";
    grade2Input.value = "";
    grade3Input.value = "";
    attendanceInput.value = "";
}

// ---- دالة عرض قائمة الطلاب ----
function renderStudentList() {
    if (studentsList.length === 0) {
        studentListBox.innerHTML = `<p class="text-muted text-center">لم يتم إضافة طلاب بعد...</p>`;
        return;
    }

    let html = "";
    studentsList.forEach((student, index) => {
        html += `
            <div class="student-item">
                <strong>${index + 1}. ${student.name}</strong>
                — المواد: ${student.grade1}, ${student.grade2}, ${student.grade3}
                | المتوسط: <span class="badge bg-primary">${student.getAverage().toFixed(1)}</span>
                | الحضور: <span class="badge bg-info">${student.attendance}%</span>
            </div>
        `;
    });
    studentListBox.innerHTML = html;
}


// ---- زر إضافة طالب ----
addBtn.onclick = function () {
    try {
        // أخذ القيم من حقول الإدخال
        const name       = studentNameInput.value;
        const grade1     = grade1Input.value;
        const grade2     = grade2Input.value;
        const grade3     = grade3Input.value;
        const attendance = attendanceInput.value;

        // محاولة تخليق كائن جديد (حارس الأمان سيرمي خطأ إذا كانت البيانات خاطئة)
        const newStudent = new Student(name, grade1, grade2, grade3, attendance);

        // إذا نجح ← دفع الكائن إلى المصفوفة
        studentsList.push(newStudent);

        // عرض القائمة المحدّثة
        renderStudentList();

        // إخفاء أي خطأ سابق
        errorBox.classList.add("d-none");

        // تفريغ الحقول
        clearInputs();

    } catch (error) {
        // التقاط الخطأ وعرضه على الشاشة
        showError(error.message);
    }
};


// ============================================================
//  الخطوة 4: لجنة الرأفة (Filter, Map, Reduce)
// ============================================================
mercyBtn.onclick = function () {

    if (studentsList.length === 0) {
        reportBox.innerHTML = `<p class="text-danger text-center fw-bold">⚠️ لا يوجد طلاب في النظام! أضف طلاباً أولاً.</p>`;
        return;
    }

    // 1) Filter: استخراج الطلاب الذين يقع متوسطهم بين 40 و 49
    const strugglingStudents = studentsList.filter(student => {
        const avg = student.getAverage();
        return avg >= 40 && avg <= 49;
    });

    // 2) Map: إضافة 5 درجات رأفة لمتوسط كل طالب متعثر
    const adjustedStudents = strugglingStudents.map(student => {
        return {
            name: student.name,
            originalAvg: student.getAverage(),
            newAvg: student.getAverage() + 5
        };
    });

    // 3) Reduce: حساب المتوسط العام بعد الرأفة
    let overallAvgAfterMercy = 0;
    if (adjustedStudents.length > 0) {
        const totalNewAvg = adjustedStudents.reduce((sum, s) => sum + s.newAvg, 0);
        overallAvgAfterMercy = totalNewAvg / adjustedStudents.length;
    }

    // 4) الطباعة على الشاشة باستخدام Template Literals
    if (adjustedStudents.length === 0) {
        reportBox.innerHTML = `
            <div class="report-content text-center">
                <h5>📋 نتيجة لجنة الرأفة</h5>
                <p class="fs-5">🎉 لا يوجد طلاب متعثرون (متوسط بين 40-49).</p>
                <p>جميع الطلاب إما ناجحون أو أقل من الحد الأدنى للرأفة.</p>
            </div>
        `;
    } else {
        let studentDetails = adjustedStudents.map(s => `
            <tr>
                <td class="fw-bold">${s.name}</td>
                <td><span class="badge bg-danger">${s.originalAvg.toFixed(1)}</span></td>
                <td><span class="badge bg-success">${s.newAvg.toFixed(1)}</span></td>
            </tr>
        `).join("");

        reportBox.innerHTML = `
            <div class="report-content">
                <h5 class="text-center mb-3">📋 تقرير لجنة الرأفة</h5>
                <p><strong>عدد الطلاب المتعثرين:</strong> <span class="badge bg-warning text-dark fs-6">${adjustedStudents.length}</span></p>
                <table class="table table-bordered table-hover text-center">
                    <thead class="table-dark">
                        <tr>
                            <th>اسم الطالب</th>
                            <th>المتوسط قبل الرأفة</th>
                            <th>المتوسط بعد الرأفة (+5)</th>
                        </tr>
                    </thead>
                    <tbody>
                        ${studentDetails}
                    </tbody>
                </table>
                <div class="text-center mt-3 p-2 bg-light rounded">
                    <strong>المتوسط العام بعد الرأفة:</strong>
                    <span class="badge bg-primary fs-5">${overallAvgAfterMercy.toFixed(2)}</span>
                </div>
            </div>
        `;
    }
};
