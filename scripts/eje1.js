var loginForm=document.getElementById("loginF");

loginForm.addEventListener("submit",function(event){
    event.preventDefault();
    var x1=document.getElementById("texto").value;
    var x2=document.getElementById("email").value;
    var x3=document.getElementById("psw").value;
    var x4=document.getElementById("num").value;
    var x5=document.getElementById("fecha").value;
    var x6=document.getElementById("hora").value;
    //!anidar if y elses preguntar por cada uno
    if(x1==""){
        alert("Porfavor llenar el espacio"+x1);
    }else if(x2==""){
        alert("Porfavor llenar el espacio"+x2);
    }else if(x3==""){
        alert("Porfavor llenar el espacio"+x3);
    }else if(x4==""){
        alert("Porfavor llenar el espacio"+x4);
    }else if(x5==""){
        alert("Porfavor llenar el espacio"+x5);
    }else if(x6==""){
        alert("Porfavor llenar el espacio"+x6);
    }else{
        alert("todos los espacios estan llenos")
    }
})