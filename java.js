 /* ============ REGISTER SCRIPT ============ */

    var users = [];
    var registerBtn = document.getElementById("registerBtn");

    if (registerBtn) {
        registerBtn.addEventListener("click", function () {

            var firstInput = document.getElementById("firstname");
            var middleInput = document.getElementById("middle");
            var lastInput = document.getElementById("lastname");
            var ageInput = document.getElementById("age");
            var gmailInput = document.getElementById("gmail");

            var first = firstInput.value.trim();
            var middle = middleInput.value.trim();
            var last = lastInput.value.trim();
            var age = ageInput.value.trim();
            var gmail = gmailInput.value.trim();

            // REMOVE ERROR STYLES
            firstInput.classList.remove("input-error");
            middleInput.classList.remove("input-error");
            lastInput.classList.remove("input-error");
            ageInput.classList.remove("input-error");
            gmailInput.classList.remove("input-error");

            var hasError = false;

            /* ===== CHECK ALL REQUIRED FIELDS ===== */

            if (first === "") {
                firstInput.classList.add("input-error");
                hasError = true;
            }

            if (last === "") {
                lastInput.classList.add("input-error");
                hasError = true;
            }

            if (age === "") {
                ageInput.classList.add("input-error");
                hasError = true;
            }

            if (gmail === "") {
                gmailInput.classList.add("input-error");
                hasError = true;
            }

            if (hasError) {
                swal(
                    "Missing Information",
                    "Please fill in all required fields highlighted in red",
                    "warning"
                );
                return;
            }

            // MIDDLE NAME OPTIONAL
            if (middle === "") {
                middle = "N/A";
            }

            var user = {
                first: first,
                middle: middle,
                last: last,
                age: age,
                gmail: gmail
            };

            users.push(user);
            displayUsers(users);

            swal("Registration Successful ✅", "Your information has been saved", "success");

            // CLEAR INPUTS
            firstInput.value = "";
            middleInput.value = "";
            lastInput.value = "";
            ageInput.value = "";
            gmailInput.value = "";

            firstInput.focus();
        });
    }

/* ============ DISPLAY FUNCTION ============ */
function displayUsers(users) {

    var outputBox = document.getElementById("output-box");
    if (!outputBox) return;

    outputBox.innerHTML = "<h2>Registered Info</h2>";

    for (var i = 0; i < users.length; i++) {
        outputBox.innerHTML +=
            "<div style='margin-bottom:15px; padding-bottom:10px; border-bottom:1px solid #ccc;'>" +
                "<p><strong>First Name:</strong> " + users[i].first + "</p>" +
                "<p><strong>Middle Name:</strong> " + users[i].middle + "</p>" +
                "<p><strong>Last Name:</strong> " + users[i].last + "</p>" +
                "<p><strong>Age:</strong> " + users[i].age + "</p>" +
                "<p><strong>Gmail:</strong> " + users[i].gmail + "</p>" +
            "</div>";
    }
}
