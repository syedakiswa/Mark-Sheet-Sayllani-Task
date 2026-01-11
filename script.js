// var specs = prompt("Where does pop lives ?")

// if (specs === 'Karachi') {
//     alert("correct answer ")
// }

// if (specs === 'Karachi') {
//     alert("Correct Answer")
// } else {
//     alert('Please Try Again ')
// }



// console.log(5 == '5')
// console.log(5 === '5')


// let age = 16;

// if (age >= 18) {
//     console.log('You are eligible for vote ')
// }


// let age = prompt("Enter Your age for vote: ")


// if (age >= 18) {
//     console.log("You are eligible for vote ")
// } else {
//     console.log('You are not eligible for vote  ')
// }




// Generate Result

function generateMarkSheet() {
    // get subject marks 

    let urdu = Number(document.getElementById("urdu").value);
    let english = Number(document.getElementById("english").value)
    let math = Number(document.getElementById("math").value)
    let science = Number(document.getElementById("science").value)


    let resultDiv = document.getElementById("result");

    // total percentage

    let total = urdu + english + math + science;

    let percentage = total / 4

    // grade decide user if - else condition 
    let grade = "";

    let status = "";


    if (percentage >= 90) {
        grade = "A+"
        status = "Top"
    } else if (percentage >= 80) {
        grade = "A"
        status = " Pass"
    } else if (percentage >= 70) {
        grade = "B"
        status = 'Pass'
    } else if (percentage >= 60) {
        grade = "C"
        status = "Pass "
    } else if (percentage >= 50) {
        grade = "D"
        status = "Pass"
    } else {
        grade = "F"
        status = "Fail "
    }


    // Fail Check  : age kaise subject mai 33 sai kam number hay tu wo fail hay 

    if (urdu < 33 || english < 33 || math < 33 || science < 33) {
        status = "FAIL in this subject"
    }


    // result show 

    resultDiv.innerHTML = `
          <strong> Total Marks</strong> 
          ${total}/400  
          <br> <strong> Percentage: </strong>
          ${percentage.toFixed(2)}% <br>
          <strong > Grade: </strong> 
          ${grade} <br>
          <strong> Result:</strong>
          ${status}
    `;


}