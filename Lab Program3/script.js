
function validateform() {

    let name = document.getElementById("name").value;
    let email = document.getElementById("email").value;
    let password = document.getElementById("password").value;
    let mobile = document.getElementById("mobile").value;
    let date = document.getElementById("date").value;

    let msg = document.getElementById("msg");


    let n = /^[A-Za-z ]{3,}$/;

    let e = /^[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}$/;

    let p = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).{8,}$/;

    let m = /^[6-9]\d{9}$/;


    if (!n.test(name)) {
        msg.innerHTML = "Invalid Name";
    }

    else if (!e.test(email)) {
        msg.innerHTML = "Invalid Email";
    }

    else if (!p.test(password)) {
        msg.innerHTML = "Invalid Password";
    }

    else if (!m.test(mobile)) {
        msg.innerHTML = "Invalid Mobile Number";
    }

    else {
        alert("Registration Successful");
        return true;
    }

    return false;
}
