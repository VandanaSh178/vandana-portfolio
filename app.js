function sayHello() {
    alert("Hello! Thanks for visiting my portfolio.");
}

function submitForm(event) {
    event.preventDefault();

    const messageField = document.getElementById("message");
    const message = messageField.value.trim();

    if (!message) {
        alert("Please enter a message before submitting.");
        messageField.focus();
        return;
    }

    const subject = encodeURIComponent("Portfolio contact message");
    const body = encodeURIComponent(message);
    window.location.href = `mailto:vandanasharma12b.jssp@gmail.com?subject=${subject}&body=${body}`;
}