function login(){

    let name = document.getElementById("name").value.trim();
    let mobile = document.getElementById("mobile").value.trim();
    let message = document.getElementById("message");

    // Clear previous message
    message.innerHTML = "";

    // Name validation
    if(name === ""){
        message.style.color = "red";
        message.innerHTML = "Please enter your name.";
        return;
    }

    // Mobile validation
    if(mobile.length !== 10 || isNaN(mobile)){
        message.style.color = "red";
        message.innerHTML = "Enter a valid 10-digit mobile number.";
        return;
    }

    // Save locally (demo only)
    localStorage.setItem("playerName", name);
    localStorage.setItem("playerMobile", mobile);

    message.style.color = "green";
    message.innerHTML = "Login Successful...";

    setTimeout(function(){
        window.location.href = "home.html";
    },1000);

}
