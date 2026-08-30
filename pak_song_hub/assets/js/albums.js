```javascript
// ================= ALBUMS PAGE JS =================

// Wait until page is completely loaded
document.addEventListener("DOMContentLoaded", function () {

    const albumCards = document.querySelectorAll(".album-card");
    const playButtons = document.querySelectorAll(".play-btn");

    // ================= PLAY BUTTON =================

    playButtons.forEach(function (button) {

        button.addEventListener("click", function (event) {

            event.preventDefault();

            const card = button.closest(".album-card");
            const albumName = card.querySelector("h3").textContent;
            const artistName = card.querySelector(".artist-name").textContent;

            alert(
                "▶ Playing Album\n\n" +
                albumName +
                "\nby " +
                artistName
            );

        });

    });


    // ================= CARD CLICK =================

    albumCards.forEach(function (card) {

        card.addEventListener("click", function (event) {

            // Don't trigger when play button is clicked
            if (event.target.closest(".play-btn")) {
                return;
            }

            const albumName =
                card.querySelector("h3").textContent;

            console.log("Album selected:", albumName);

        });

    });


    // ================= ALBUM HOVER =================

    albumCards.forEach(function (card) {

        card.addEventListener("mouseenter", function () {

            card.style.transition = "0.3s ease";

        });

        card.addEventListener("mouseleave", function () {

            card.style.transition = "0.3s ease";

        });

    });


    // ================= LOAD MESSAGE =================

    console.log(
        "Pakistan Music Hub Albums Page Loaded Successfully!"
    );

});
```
