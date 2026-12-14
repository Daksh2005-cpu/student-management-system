
document.addEventListener("DOMContentLoaded", function () {

    function getStudents() {
        return JSON.parse(localStorage.getItem("students")) || [];
    }

    function saveStudents(students) {
        localStorage.setItem("students", JSON.stringify(students));
    }

    // ADD STUDENT
    const studentForm = document.getElementById("studentForm");

    if (studentForm) {
        studentForm.addEventListener("submit", function (event) {
            event.preventDefault();

            const students = getStudents();

            const newStudent = {
                id: Date.now(),
                name: document.getElementById("studentName").value.trim(),
                roll: document.getElementById("rollNumber").value.trim(),
                email: document.getElementById("studentEmail").value.trim(),
                phone: document.getElementById("studentPhone").value.trim(),
                course: document.getElementById("studentCourse").value,
                gender: document.getElementById("studentGender").value,
                address: document.getElementById("studentAddress").value.trim(),
                status: "Active"
            };

            const message = document.getElementById("formMessage");

            const duplicate = students.some(student =>
                String(student.roll || "").toLowerCase() === newStudent.roll.toLowerCase()
            );

            if (duplicate) {
                message.style.color = "red";
                message.textContent = "This Roll Number already exists!";
                return;
            }

            students.push(newStudent);
            saveStudents(students);

            message.style.color = "green";
            message.textContent = "Student added successfully!";
            studentForm.reset();
        });
    }

    // DASHBOARD TABLE
    const studentTable = document.getElementById("studentTable");

    function displayDashboardStudents() {
        if (!studentTable) return;

        const students = getStudents();
        studentTable.innerHTML = "";

        if (students.length === 0) {
            studentTable.innerHTML =
                '<tr><td colspan="5">No students added yet!</td></tr>';
        } else {
            students.slice(-3).reverse().forEach(student => {
                const row = document.createElement("tr");

                [
                    student.roll,
                    student.name,
                    student.course,
                    student.email,
                    student.status || "Active"
                ].forEach(value => {
                    const cell = document.createElement("td");
                    cell.textContent = value || "";
                    row.appendChild(cell);
                });

                studentTable.appendChild(row);
            });
        }

        const total = document.getElementById("totalStudents");
        if (total) total.textContent = students.length;
    }

    displayDashboardStudents();

    // VIEW ALL STUDENTS
    const allStudentsTable = document.getElementById("allStudentsTable");

    function displayAllStudents(search = "") {
        if (!allStudentsTable) return;

        const students = getStudents();
        allStudentsTable.innerHTML = "";

        const filteredStudents = students.filter(student => {
            const data = [
                student.roll, student.name, student.course,
                student.email, student.phone
            ].join(" ").toLowerCase();

            return data.includes(search.toLowerCase());
        });

        if (filteredStudents.length === 0) {
            allStudentsTable.innerHTML =
                '<tr><td colspan="7">No students found!</td></tr>';
            return;
        }

        filteredStudents.forEach(student => {
            const row = document.createElement("tr");

            [
                student.roll,
                student.name,
                student.course,
                student.email,
                student.phone,
                student.status || "Active"
            ].forEach(value => {
                const cell = document.createElement("td");
                cell.textContent = value || "";
                row.appendChild(cell);
            });

            const actionCell = document.createElement("td");
            const deleteBtn = document.createElement("button");

            deleteBtn.textContent = "Delete";
            deleteBtn.className = "delete-btn";

            deleteBtn.addEventListener("click", function () {
                if (confirm("Are you sure you want to delete this student?")) {
                    const updatedStudents = getStudents().filter(
                        item => item.id !== student.id
                    );

                    saveStudents(updatedStudents);
                    displayAllStudents(search);
                }
            });

            actionCell.appendChild(deleteBtn);
            row.appendChild(actionCell);
            allStudentsTable.appendChild(row);
        });
    }

    displayAllStudents();

    const viewSearchInput = document.getElementById("viewSearchInput");

    if (viewSearchInput) {
        viewSearchInput.addEventListener("input", function () {
            displayAllStudents(this.value);
        });
    }

    // DASHBOARD SEARCH
    const searchInput = document.getElementById("searchInput");

    if (searchInput && studentTable) {
        searchInput.addEventListener("input", function () {
            const value = this.value.toLowerCase();

            studentTable.querySelectorAll("tr").forEach(row => {
                row.style.display =
                    row.textContent.toLowerCase().includes(value) ? "" : "none";
            });
        });
    }

    // VIEW ALL BUTTON
    const viewAllBtn = document.getElementById("viewAllBtn");

    if (viewAllBtn) {
        viewAllBtn.addEventListener("click", function () {
            window.location.href = "view-student.html";
        });
    }

    // SIDEBAR MENU
    const menuBtn = document.getElementById("menuBtn");
    const sidebar = document.querySelector(".sidebar");

    if (menuBtn && sidebar) {
        menuBtn.addEventListener("click", function () {
            sidebar.classList.toggle("show");
        });
    }

    // LOGOUT
    const logoutBtn = document.getElementById("logoutBtn");

    if (logoutBtn) {
        logoutBtn.addEventListener("click", function (event) {
            event.preventDefault();

            if (confirm("Are you sure you want to logout?")) {
                window.location.href = "index.html";
            }
        });
    }

});
