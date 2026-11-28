document.getElementById("formcontainer").addEventListener("submit",(e)=>{
    e.preventDefault();
    let name = document.getElementById("full2").value;
    let email = document.getElementById("input2").value;
    let mobile = document.getElementById("input4").value;
    let password = document.getElementById("input3").value;
    // console.log(name,email,mobile,password);

    let userData={
        username: name,
        userEmail: email,
        userPassword: password,
        userMobile: mobile,

    };
    // console.log(userData);
    localStorage.setItem("userinfo",JSON.stringify(userData));
    alert("Account created successfully!!!");
    window.location.href="./Login.html"; 
});