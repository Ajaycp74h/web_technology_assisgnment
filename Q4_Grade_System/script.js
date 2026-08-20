const form =
    document.getElementById("gradeForm");

form.addEventListener("submit", function(event) {

    event.preventDefault();

    const inputs =
        document.querySelectorAll(
            ".subject input"
        );

    let marks = [];

    // Iteration
    for (let i = 0; i < inputs.length; i++) {

        marks.push(
            Number(inputs[i].value)
        );

    }

    let total = calculateTotal(marks);

    let average =
        total / marks.length;

    let grade =
        calculateGrade(average);

    let status =
        calculateStatus(marks);

    document.getElementById("total")
        .textContent = total;

    document.getElementById("average")
        .textContent = average.toFixed(2);

    document.getElementById("grade")
        .textContent = grade;

    document.getElementById("status")
        .textContent = status;

    document.getElementById("result")
        .style.display = "block";

});


function calculateTotal(marks) {

    let total = 0;

    for (let mark of marks) {

        total += mark;

    }

    return total;
}


function calculateGrade(average) {

    if (average >= 90) {
        return "A+";
    }

    if (average >= 80) {
        return "A";
    }

    if (average >= 70) {
        return "B";
    }

    if (average >= 60) {
        return "C";
    }

    if (average >= 50) {
        return "D";
    }

    return "F";
}


function calculateStatus(marks) {

    for (let mark of marks) {

        if (mark < 35) {
            return "FAIL";
        }

    }

    return "PASS";
}


function resetForm() {

    form.reset();

    document.getElementById("result")
        .style.display = "none";

}
