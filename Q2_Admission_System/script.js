const form = document.getElementById("admissionForm");

const progressBar =
    document.getElementById("progressBar");

const inputs =
    form.querySelectorAll("input, select, textarea");


inputs.forEach(input => {

    input.addEventListener("input", updateProgress);

});


function updateProgress() {

    let completed = 0;

    inputs.forEach(input => {

        if (input.value.trim() !== "") {
            completed++;
        }

    });

    let percentage =
        (completed / inputs.length) * 100;

    progressBar.style.width =
        percentage + "%";
}


form.addEventListener("submit", function(event) {

    event.preventDefault();

    const name =
        document.getElementById("fname").value
        + " "
        + document.getElementById("lname").value;

    const email =
        document.getElementById("email").value;

    const course =
        document.getElementById("course").value;

    document.getElementById("studentDetails").innerHTML =
        `
        <b>Name:</b> ${name}<br>
        <b>Email:</b> ${email}<br>
        <b>Course:</b> ${course}<br><br>
        Your admission application has been received.
        `;

    form.style.display = "none";

    document.getElementById("result")
        .style.display = "block";

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});
