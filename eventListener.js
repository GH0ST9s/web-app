let form = document.forms["registration"];

form.addEventListener("submit", function(event);

function validateForm() {
    let x = document.forms["registration"]["fullname"].value;
    if (x == "") {
        alert("Name must be filled out");
        return false;
    }

    form.addEventListener("submit", function(event){
        // let val = validateEmail();
        let email = document.forms["registration"]["email"].value;
        let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
        if (email == "") {
            document.getElementById("emailError").innerText = "Email must be filled out!";
            event.preventDefault();
            return false;
        } else if (!email.match(emailPattern)) {
            document.getElementById("emailError").innerText = "Please enter a valid email address!";
            event.preventDefault();
            return false;
        }
        
    });
    // x = document.forms["registration"]["email"].value;
    // if (x == "") {
    //     document.getElementById("emailError").innerText = "Email must be filled out!";
    //     return false;
    // }

    x = document.forms["registration"]["password"].value;
    if (x == "") {
        alert("Password must be filled out");
        return false;
    }

    x = document.forms["registration"]["phone"].value;
    if (x == "") {
        alert("Phone number must be filled out");
        return false;
    } else if (isNaN(x) && x !== "" && x != null && x.length == 10) {
        alert("Phone number must be numeric");
        return false;
    }

    return true;
}

function validateEmail() {
    let email = document.forms["registration"]["email"].value;
    let emailPattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;
    if (email == "") {
        document.getElementById("emailError").innerText = "Email must be filled out!";
        return false;
    } else if (!email.match(emailPattern)) {
        document.getElementById("emailError").innerText = "Please enter a valid email address!";
        return false;
    }

    
}