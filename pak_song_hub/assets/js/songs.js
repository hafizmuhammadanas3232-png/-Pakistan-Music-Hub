```javascript
/* ================= SONG FILTER SYSTEM ================= */

const songSearch =
    document.getElementById("songSearch");

const artistFilter =
    document.getElementById("artistFilter");

const genreFilter =
    document.getElementById("genreFilter");

const languageFilter =
    document.getElementById("languageFilter");

const yearFilter =
    document.getElementById("yearFilter");

const resetFilters =
    document.getElementById("resetFilters");

const songRows =
    document.querySelectorAll(".song-row");

const songCount =
    document.getElementById("songCount");

const noResults =
    document.getElementById("noResults");


/* ================= FILTER FUNCTION ================= */

function filterSongs() {

    if (!songRows.length) return;


    const searchValue =
        songSearch
            ? songSearch.value.toLowerCase()
            : "";


    const selectedArtist =
        artistFilter
            ? artistFilter.value
            : "all";


    const selectedGenre =
        genreFilter
            ? genreFilter.value
            : "all";


    const selectedLanguage =
        languageFilter
            ? languageFilter.value
            : "all";


    const selectedYear =
        yearFilter
            ? yearFilter.value
            : "all";


    let visibleSongs = 0;


    songRows.forEach(function(song) {

        const title =
            song.dataset.title.toLowerCase();

        const artist =
            song.dataset.artist;

        const genre =
            song.dataset.genre;

        const language =
            song.dataset.language;

        const year =
            song.dataset.year;


        const searchMatch =
            title.includes(searchValue) ||
            artist.toLowerCase().includes(searchValue) ||
            genre.toLowerCase().includes(searchValue);


        const artistMatch =
            selectedArtist === "all" ||
            artist === selectedArtist;


        const genreMatch =
            selectedGenre === "all" ||
            genre === selectedGenre;


        const languageMatch =
            selectedLanguage === "all" ||
            language === selectedLanguage;


        const yearMatch =
            selectedYear === "all" ||
            year === selectedYear;


        if (
            searchMatch &&
            artistMatch &&
            genreMatch &&
            languageMatch &&
            yearMatch
        ) {

            song.style.display = "grid";

            visibleSongs++;

        } else {

            song.style.display = "none";

        }

    });


    /* Update Song Count */

    if (songCount) {

        songCount.textContent =
            visibleSongs + " Songs Found";

    }


    /* No Results */

    if (noResults) {

        if (visibleSongs === 0) {

            noResults.style.display = "block";

        } else {

            noResults.style.display = "none";

        }

    }

}


/* ================= EVENT LISTENERS ================= */

if (songSearch) {

    songSearch.addEventListener(
        "input",
        filterSongs
    );

}


if (artistFilter) {

    artistFilter.addEventListener(
        "change",
        filterSongs
    );

}


if (genreFilter) {

    genreFilter.addEventListener(
        "change",
        filterSongs
    );

}


if (languageFilter) {

    languageFilter.addEventListener(
        "change",
        filterSongs
    );

}


if (yearFilter) {

    yearFilter.addEventListener(
        "change",
        filterSongs
    );

}


/* ================= RESET FILTERS ================= */

if (resetFilters) {

    resetFilters.addEventListener(
        "click",
        function() {

            if (songSearch) {
                songSearch.value = "";
            }

            if (artistFilter) {
                artistFilter.value = "all";
            }

            if (genreFilter) {
                genreFilter.value = "all";
            }

            if (languageFilter) {
                languageFilter.value = "all";
            }

            if (yearFilter) {
                yearFilter.value = "all";
            }

            filterSongs();

        }
    );

}


/* ================= PLAY BUTTON ================= */

const mainPlayBtn =
    document.getElementById("mainPlayBtn");

const coverPlay =
    document.querySelector(".cover-play");


function togglePlay(button) {

    if (!button) return;

    const icon =
        button.querySelector("i");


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

}


if (mainPlayBtn) {

    mainPlayBtn.addEventListener(
        "click",
        function() {

            togglePlay(this);

        }
    );

}


if (coverPlay) {

    coverPlay.addEventListener(
        "click",
        function() {

            togglePlay(this);

        }
    );

}


/* ================= SHARE BUTTON ================= */

const shareBtn =
    document.getElementById("shareBtn");


if (shareBtn) {

    shareBtn.addEventListener(
        "click",
        function() {

            if (navigator.share) {

                navigator.share({

                    title:
                        "Tajdar-e-Haram",

                    text:
                        "Listen to Tajdar-e-Haram on Pakistan Music Hub",

                    url:
                        window.location.href

                });

            } else {

                navigator.clipboard.writeText(
                    window.location.href
                );

                alert(
                    "Song link copied to clipboard!"
                );

            }

        }
    );

}


/* ================= YOUTUBE PLACEHOLDER ================= */

const youtubeDemoBtn =
    document.getElementById(
        "youtubeDemoBtn"
    );


if (youtubeDemoBtn) {

    youtubeDemoBtn.addEventListener(
        "click",
        function() {

            alert(
                "Add your YouTube embed iframe here."
            );

        }
    );

}


/* ================= PAGE LOADED ================= */

document.addEventListener(
    "DOMContentLoaded",
    function() {

        console.log(
            "Pakistan Music Hub - Songs Module Loaded"
        );

    }
);
```
