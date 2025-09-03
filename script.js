/*
Write a JavaScript program that:

Defines an array of student grades (numbers from 0 to 100).
Creates a function getAverage(grades) that:
Uses a loop to calculate the sum of grades.
Uses control flow (if / else) to check if the average is passing (≥ 50) or failing (< 50).

Creates another function filterPassed(grades) that uses an array built-in function (filter) to return only grades ≥ 50.

Creates another function doubleGrades(grades) that uses an array built-in function (map) to increase each grade by 10 (but max is 100).

Calls all functions and prints results.
*/



/*Array of student Grades*/
let studentGrades = [99,65,50,78,100,100,98,12,99,89,92];

/*A function that calculates the average grades*/
function averageGrades(studentGrades){
    let sumOfGrades = 0;
    // for(let i = 0 ; i<studentGrades.length ; i++ ){
    //     sumOfGrades += studentGrades[i];
    // }
    averageGrades.forEach(grade => {sum += grade})

    let averageScore = (sumOfGrades/studentGrades.length);
    if(averageScore >= 50){
        return 'Passed';
    } else {
        return 'Failed!';
    }
}

// Function to filter only passing grades (>= 50)
function filterPassed(studentGrades){
    return studentGrades.filter(grade => grade>=50);
}

function doubleGrades(studnetGrades){
    let studentGradesAfterIncrement = studentGrades.map(grade => {
        if(grade < 100){
            return grade +10;
        } else{
            return grade;
        }
    })
    return studentGradesAfterIncrement;
}
let studentStatus = averageGrades(studentGrades);
let passed = filterPassed(studentGrades);
let gradesAfterIncrement = doubleGrades(studentGrades);

console.log(`
    Student status: ${studentStatus} \n
    Passing Grades: ${passed} \n
    Grades after increment: ${gradesAfterIncrement}
`);



