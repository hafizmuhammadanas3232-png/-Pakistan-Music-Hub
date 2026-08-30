```javascript
/* ================= PROFILE TABS ================= */

const profileTabs =
    document.querySelectorAll(".profile-tab");

const tabContents =
    document.querySelectorAll(".tab-content");


profileTabs.forEach(function(tab) {

    tab.addEventListener("click", function() {

        const target =
            this.dataset.tab;


        /* Remove active from all tabs */

        profileTabs.forEach(function(item) {

            item.classList.remove("active");

        });


        /* Add active to clicked tab */

        this.classList.add("active");


        /* Hide all content */

        tabContents.forEach(function(content) {

            content.classList.remove("active");

        });


        /* Show selected content */

        const selectedContent =
            document.getElementById(target);

        if (selectedContent) {

            selectedContent.classList.add("active");

        }

    });

});


/* ================= SONG PLAY BUTTONS ================= */

const songButtons =
    document.querySelectorAll(".song-play");


songButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        const icon =
            this.querySelector("i");


        /* Stop other buttons */

        songButtons.forEach(function(otherButton) {

            const otherIcon =
                otherButton.querySelector("i");

            if (otherButton !== button) {

                otherIcon.classList.remove(
                    "bi-pause-fill"
                );

                otherIcon.classList.add(
                    "bi-play-fill"
                );

            }

        });


        /* Toggle current button */

        if (
            icon.classList.contains(
                "bi-play-fill"
            )
        ) {

            icon.classList.remove(
                "bi-play-fill"
            );

            icon.classList.add(
                "bi-pause-fill"
            );

        } else {

            icon.classList.remove(
                "bi-pause-fill"
            );

            icon.classList.add(
                "bi-play-fill"
            );

        }

    });

});


/* ================= PLAY ALL ================= */

const playAll =
    document.querySelector(".play-all-btn");


if (playAll) {

    playAll.addEventListener("click", function() {

        alert(
            "Music player will start playing popular songs."
        );

    });

}


/* ================= PLAY ALBUM ================= */

const playAlbum =
    document.querySelector(".play-album");


if (playAlbum) {

    playAlbum.addEventListener("click", function() {

        alert(
            "Album playback started!"
        );

    });

}


/* ================= ALBUM PLAY BUTTONS ================= */

const albumButtons =
    document.querySelectorAll(".album-cover button");


albumButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        alert(
            "Album player will open here."
        );

    });

});


/* ================= PROFILE LOAD ================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        console.log(
            "Pakistan Music Hub - Artist Profile Loaded"
        );

    }
);
```
