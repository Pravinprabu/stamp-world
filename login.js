document.addEventListener("DOMContentLoaded", () => {

    const form = document.querySelector("form");

    form.addEventListener("submit", (e) => {
        e.preventDefault();

        const email = form.querySelector("input[type='email']").value.trim();
        const password = form.querySelector("input[type='password']").value.trim();

        if (!email || !password) {
            alert("Please enter email and password");
            return;
        }

        if (!/^\S+@\S+\.\S+$/.test(email)) {
            alert("Please enter a valid email");
            return;
        }

        // Backend authentication will come here
        alert("Login successful ✅");

        form.reset();
    });

});
