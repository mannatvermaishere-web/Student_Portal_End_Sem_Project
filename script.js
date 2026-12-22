

let students = JSON.parse(localStorage.getItem("students")) || [];

let form = document.getElementById("studentForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    let student = {
        name: document.getElementById("name").value,
        id: document.getElementById("studentId").value,
        department: document.getElementById("department").value,
        blood: document.getElementById("blood").value,
        phone: document.getElementById("phone").value,
        medical: document.getElementById("medical").value,
        contactName: document.getElementById("contactName").value,
        contactPhone: document.getElementById("contactPhone").value,
        address: document.getElementById("address").value
    };

    students.push(student);

    localStorage.setItem("students", JSON.stringify(students));

    alert("Student information saved successfully!");

    form.reset();

    displayStudents();

});


function displayStudents() {

    let list = document.getElementById("studentList");

    list.innerHTML = "";

    students.forEach(function(student, index) {

        let card = document.createElement("div");

        card.className = "student-card";

        let heading = document.createElement("h3");
        heading.textContent = student.name;

        let details = document.createElement("p");

        details.textContent =
            "Student ID: " + student.id +
            " | Department: " + student.department +
            " | Blood Group: " + student.blood;

        let medical = document.createElement("p");
        medical.textContent = "Medical Conditions: " + (student.medical || "Not specified");

        let contact = document.createElement("p");
        contact.textContent = "Emergency Contact: " + student.contactName;

        let number = document.createElement("p");
        number.textContent = "Emergency Number: " + student.contactPhone;

        let address = document.createElement("p");
        address.textContent = "Address: " + (student.address || "Not specified");

        let call = document.createElement("a");
        call.className = "call-btn";
        call.href = "tel:" + student.contactPhone;
        call.textContent = "Call Emergency Contact";

        let del = document.createElement("button");
        del.className = "delete-btn";
        del.textContent = "Delete";

        del.addEventListener("click", function() {
            deleteStudent(index);
        });

        card.appendChild(heading);
        card.appendChild(details);
        card.appendChild(medical);
        card.appendChild(contact);
        card.appendChild(number);
        card.appendChild(address);
        card.appendChild(call);
        card.appendChild(del);

        list.appendChild(card);

    });

}


function deleteStudent(index) {

    students.splice(index, 1);

    localStorage.setItem("students", JSON.stringify(students));

    displayStudents();

}


document.getElementById("search").addEventListener("input", function() {

    let value = this.value.toLowerCase();

    let cards = document.querySelectorAll(".student-card");

    cards.forEach(function(card) {

        card.style.display =
            card.innerText.toLowerCase().includes(value)
            ? "block" : "none";

    });

});


displayStudents();

