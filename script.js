
const form = document.getElementById("applicationForm");

const firstName = document.getElementById("firstname:");
const lastName = document.getElementById("lastname:");
const dateOfBirth = document.getElementById("date-of-birth:");
const address = document.getElementById("address:");
const postcode = document.getElementById("postcode:");
const gcseResults = document.getElementById("gcse-results:");

const course1 = document.getElementById("course-1");
const course2 = document.getElementById("course-2");
const course3 = document.getElementById("course-3");

const parentName = document.getElementById("parent-name:");
const parentLastName = document.getElementById("parent-lastname:");
const emailAddress = document.getElementById("email-address:");
const parentPhone = document.getElementById("parent-phone:");
const parentAddress = document.getElementById("parent-address:");
const parentPostcode = document.getElementById("parent-postcode:");
const parentOccupation = document.getElementById("parent-occupation:");

const submit = document.getElementById("submit");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    if (firstName.value.trim() === "") {
        alert("Please enter your first name");
        firstName.focus();
    }
    else if (lastName.value.trim() === "") {
        alert("Please enter your last name");
        lastName.focus();
    }
    else if (dateOfBirth.value === "") {
        alert("Please enter your date of birth");
        dateOfBirth.focus();
    }
    else if (address.value.trim() === "") {
        alert("Please enter your address");
        address.focus();
    }
    else if (postcode.value.trim() === "") {
        alert("Please enter your postcode");
        postcode.focus();
    }
    else if (gcseResults.files.length === 0) {
        alert("Please upload your GCSE results");
        gcseResults.focus();
    }
    else if (course1.value === "") {
        alert("Please select your first course choice");
        course1.focus();
    }
    else if (course2.value === "") {
        alert("Please select your second course choice");
        course2.focus();
    }
    else if (course3.value === "") {
        alert("Please select your third course choice");
        course3.focus();
    }
    else if (parentName.value.trim() === "") {
        alert("Please enter the parent or guardian's name");
        parentName.focus();
    }
    else if (parentLastName.value.trim() === "") {
        alert("Please enter the parent or guardian's last name");
        parentLastName.focus();
    }
    else if (emailAddress.value.trim() === "") {
        alert("Please enter an email address");
        emailAddress.focus();
    }
    else if (parentPhone.value.trim() === "") {
        alert("Please enter a phone number");
        parentPhone.focus();
    }
    else if (parentAddress.value.trim() === "") {
        alert("Please enter the parent or guardian's address");
        parentAddress.focus();
    }
    else if (parentPostcode.value.trim() === "") {
        alert("Please enter the parent or guardian's postcode");
        parentPostcode.focus();
    }
    else if (parentOccupation.value.trim() === "") {
        alert("Please enter the parent or guardian's occupation");
        parentOccupation.focus();
    }
    else {
        form.submit();
    }

});
