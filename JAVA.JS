function emailSend() {
        let parms = {
        name : document.getElementById("name").value,
        email : document.getElementById("email").value,
        age : document.getElementById("age").value,
        Adress: document.getElementById("Adress").value,
        gender: document.getElementById("gender").value,
        year : document.getElementById("year").value,
        specialisation : document.getElementById("specialisation").value,
        course_offering : document.getElementById("course_offering").value,
        }
        emailjs.send("service_9b2ki6d","template_7azwqvm",parms).then(alert("Email sent successfully!"))
   
    }
