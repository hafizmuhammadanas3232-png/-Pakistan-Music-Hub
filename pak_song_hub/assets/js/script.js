```javascript
/* ================= PLAY / PAUSE ================= */

const playButtons = document.querySelectorAll(".play-btn");

playButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const icon = this.querySelector("i");

        if (icon.classList.contains("bi-play-fill")) {

            // Change Play → Pause
            icon.classList.remove("bi-play-fill");
            icon.classList.add("bi-pause-fill");

        } else {

            // Change Pause → Play
            icon.classList.remove("bi-pause-fill");
            icon.classList.add("bi-play-fill");

        }

    });

});


/* ================= SEARCH ================= */

const searchInput = document.getElementById("searchInput");

searchInput.addEventListener("keyup", function() {

    const searchValue = this.value.toLowerCase();

    const songs = document.querySelectorAll(".song");

    songs.forEach(function(song) {

        const songText = song.innerText.toLowerCase();

        if (songText.includes(searchValue)) {

            song.style.display = "flex";

        } else {

            song.style.display = "none";

        }

    });

});


/* ================= NEWSLETTER ================= */

function subscribeUser() {

    const emailInput = document.getElementById("emailInput");

    const email = emailInput.value.trim();

    if (email === "") {

        alert("Please enter your email address.");

        return;
    }


    // Simple email validation
    const emailPattern =
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailPattern.test(email)) {

        alert("Please enter a valid email address.");

        return;
    }


    alert(
        "Thank you for subscribing to Pakistan Music Hub!"
    );

    emailInput.value = "";

}


/* ================= NAVBAR ACTIVE LINK ================= */

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {
            item.classList.remove("active");
        });

        this.classList.add("active");

    });

});
```
