let registerform = document.getElementById("registerform");

registerform.addEventListener("submit", (event) => {

    event.preventDefault();

    // Text Fields
    let firstname = document.getElementById("firstname");
    let middlename = document.getElementById("middlename");
    let lastname = document.getElementById("lastname");

    console.log("First Name:", firstname.value);
    console.log("Middle Name:", middlename.value);
    console.log("Last Name:", lastname.value);

    // Hidden Field
    let hiddenfield = document.getElementById("hiddenfield");
    console.log("Hidden Field:", hiddenfield.value);

    // Textarea (Address)
    let textarea = document.getElementById("textarea");
    console.log("Address:", textarea.value);

    // Email
    let email = document.getElementById("email");
    console.log("Email:", email.value);

    // Password
    let password = document.getElementById("password");
    console.log("Password:", password.value);

    // Phone Number
    let phone = document.getElementById("phone");
    console.log("Phone:", phone.value);

    // Select Box (Faculty)
    let selectbox = document.getElementById("faculty");

    console.log("Faculty:", selectbox.value);
    console.log("Selected Index:", selectbox.selectedIndex);

    // Checkbox
    let checkbox = document.getElementById("agree");
    console.log("Terms Accepted:", checkbox.checked);

    // Radio Buttons (Gender)
    let radiobuttons = document.getElementsByName("gender");

for (let radio of radiobuttons) {
    if (radio.checked) {
        console.log("Gender:", radio.value);
    }
}

    alert("Registration Successful!");
});