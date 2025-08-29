let button = document.getElementById("button")
button.addEventListener("click", modifyButton)


let username = document.getElementById("username")
username.addEventListener("click", modifyButton)


let email = document.getElementById("email")
email.addEventListener("click", modifyButton)


let password = document.getElementById("password")
password.addEventListener("click", modifyButton)


function modifyButton (){
    button.style.backgroundColor="blue"
    username.style.borderColor="green"
    email.style.borderColor="green"
    password.style.borderColor="green"
}

