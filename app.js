function sayHello() {
        alert("Hello! Thanks for visiting my portfolio.");
    }

    function submitForm(event) {
        event.preventDefault();
        const message = document.getElementById("message").value;
        if (message.trim()) {
            alert("Your message has been submitted. Thank you!");
            document.getElementById("message").value = "";
        } else {
            alert("Please enter a message before submitting.");
        }
    }