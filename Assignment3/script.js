let form = document.getElementById("feedbackForm");

let nameInput = document.getElementById("name");
let emailInput = document.getElementById("email");
let courseInput = document.getElementById("course");
let feedbackInput = document.getElementById("feedback");

let sessionUser = document.getElementById("sessionUser");
let storedData = document.getElementById("storedData");

function cleanError(id){
    document.getElementById(id).innerText = "";
}

nameInput.addEventListener("input", function(){
    if(nameInput.value.trim().length >= 3){
        cleanError("nameError");
    }
});

emailInput.addEventListener("input", function(){
    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if(emailPattern.test(emailInput.value.trim())){
        cleanError("emailError");
    }
});

courseInput.addEventListener("change", function(){
    if(courseInput.value.trim() != ""){
        cleanError("courseError");
    }
});

feedbackInput.addEventListener("input", function(){
    if(feedbackInput.value.trim() != ""){
        cleanError("feedbackError");
    }
});

form.addEventListener("submit", function(e){

    e.preventDefault();

    let valid = true;

    let name = nameInput.value.trim();
    let email = emailInput.value.trim();
    let course = courseInput.value.trim();
    let feedback = feedbackInput.value.trim();

    let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if(name.length < 3){
        document.getElementById("nameError").innerText = "Name must contain at least 3 characters.";
        valid = false;
    }

    if(email == ""){
        document.getElementById("emailError").innerText = "Email is required.";
        valid = false;
    }
    else if(!emailPattern.test(email)){
        document.getElementById("emailError").innerText = "Enter a valid email.";
        valid = false;
    }

    if(course == ""){
        document.getElementById("courseError").innerText = "Please select a course.";
        valid = false;
    }

    if(feedback == ""){
        document.getElementById("feedbackError").innerText = "Please enter feedback";
        valid = false;
    }

    if(valid){
        let student = {
            name : name,
            email : email,
            course : course,
            feedback : feedback
        };

        localStorage.setItem("studentFeedback", JSON.stringify(student));

        sessionStorage.setItem("studentName", name);

        displayData();

        form.reset();
    }

});


function displayData(){

    let data = JSON.parse(localStorage.getItem("studentFeedback"));

    if(data){
        storedData.innerHTML = 
        "<b>Name:</b> "+data.name+"<br><br>"+
        "<b>Email:</b> "+data.email+"<br><br>"+
        "<b>Course:</b> "+data.course+"<br><br>"+
        "<b>Feedback:</b> "+data.feedback;
    }
    else{
        storedData.innerHTML = "No feedback stored.";
    }

    let user = sessionStorage.getItem("studentName");

    if(user){
        sessionUser.innerText = "Current Session User: " + user;
    }
    else{
        sessionUser.innerText = "Current Session User: None";
    }

}

document.getElementById("deleteBtn").addEventListener("click", function(){
    localStorage.removeItem("studentFeedback");

    sessionStorage.removeItem("studentName");

    storedData.innerHTML = "No feedback stored";

    sessionUser.innerText = "Current Session User: None";
});

displayData();