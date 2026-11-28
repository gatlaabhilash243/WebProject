document.getElementById("formcontainer").addEventListener("submit",(e)=>{
        e.preventDefault();
    let email = document.getElementById("input2").value;
    let password = document.getElementById("input3").value;
    
    let userData=JSON.parse(localStorage.getItem("userinfo"));

    if(userData.userEmail == email && userData.userPassword == password){
        alert("login succesefully");
        window.location.href="../home/home.html"
    }else{
        alert("wrong email & password");
        window.location.reload();
    }
});





