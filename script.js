
const form = document.getElementById("employeeForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const photo = document.getElementById("photo");

    if (!photo.files[0]) {
        alert("Please upload employee photo!");
        return;
    }

    if (!photo.files[0].type.startsWith("image/")) {
        alert("Please select a valid image!");
        return;
    }

    const data = {
        company: document.getElementById("company").value,
        name: document.getElementById("name").value,
        id: document.getElementById("empId").value,
        designation: document.getElementById("designation").value,
        department: document.getElementById("department").value,
        joining: document.getElementById("joining").value,
        dob: document.getElementById("dob").value,
        blood: document.getElementById("blood").value,
        mobile: document.getElementById("mobile").value,
        email: document.getElementById("email").value,
        emergency: document.getElementById("emergency").value
    };

    function formatDate(date) {
        return new Date(date + "T00:00:00")
            .toLocaleDateString("en-IN");
    }

    // Front Side

    document.getElementById("pCompany").textContent =
        data.company.toUpperCase();

    document.getElementById("pName").textContent =
        data.name.toUpperCase();

    document.getElementById("pId").textContent = data.id;
    document.getElementById("pDesignation").textContent =
        data.designation;

    document.getElementById("pDepartment").textContent =
        data.department;

    document.getElementById("pBlood").textContent =
        data.blood;

    document.getElementById("pJoining").textContent =
        formatDate(data.joining);

    // Back Side

    document.getElementById("pCompanyBack").textContent =
        data.company.toUpperCase();

    document.getElementById("pDob").textContent =
        formatDate(data.dob);

    document.getElementById("pMobile").textContent =
        data.mobile;

    document.getElementById("pEmail").textContent =
        data.email;

    document.getElementById("pEmergency").textContent =
        data.emergency;

    // Employee Photo

    const reader = new FileReader();

    reader.onload = function(e) {
        document.getElementById("pPhoto").src = e.target.result;
    };

    reader.readAsDataURL(photo.files[0]);

});


// Print Employee ID Card

function printCard() {

    const name = document.getElementById("pName").textContent;

    if (name === "EMPLOYEE NAME") {
        alert("Please generate employee ID card first!");
        return;
    }

    window.print();
}
