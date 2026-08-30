```javascript
/* ================= ELEMENTS ================= */

const searchInput = document.getElementById("artistSearch");

const clearSearch = document.getElementById("clearSearch");

const categoryButtons =
    document.querySelectorAll(".category-btn");

const artistItems =
    document.querySelectorAll(".artist-item");

const genreFilter =
    document.getElementById("genreFilter");

const cityFilter =
    document.getElementById("cityFilter");

const languageFilter =
    document.getElementById("languageFilter");

const sortFilter =
    document.getElementById("sortFilter");

const applyFilter =
    document.getElementById("applyFilter");

const resetFilters =
    document.getElementById("resetFilters");

const resultsCount =
    document.getElementById("resultsCount");

const noResults =
    document.getElementById("noResults");

const artistsGrid =
    document.getElementById("artistsGrid");


let selectedCategory = "all";


/* ================= FILTER FUNCTION ================= */

function filterArtists() {

    const searchValue =
        searchInput.value.toLowerCase().trim();

    const genre =
        genreFilter.value;

    const city =
        cityFilter.value;

    const language =
        languageFilter.value;


    let visibleArtists = [];


    artistItems.forEach(function(item) {

        const name =
            item.dataset.name.toLowerCase();

        const categories =
            item.dataset.category.toLowerCase();

        const artistGenre =
            item.dataset.genre.toLowerCase();

        const artistCity =
            item.dataset.city.toLowerCase();

        const artistLanguage =
            item.dataset.language.toLowerCase();


        const matchesSearch =
            name.includes(searchValue);


        const matchesCategory =
            selectedCategory === "all" ||
            categories.includes(selectedCategory);


        const matchesGenre =
            genre === "all" ||
            artistGenre === genre;


        const matchesCity =
            city === "all" ||
            artistCity === city;


        const matchesLanguage =
            language === "all" ||
            artistLanguage === language;


        if (
            matchesSearch &&
            matchesCategory &&
            matchesGenre &&
            matchesCity &&
            matchesLanguage
        ) {

            item.style.display = "";

            visibleArtists.push(item);

        } else {

            item.style.display = "none";

        }

    });


    /* Update results */

    resultsCount.textContent =
        `Showing ${visibleArtists.length} artists`;


    /* No results message */

    if (visibleArtists.length === 0) {

        noResults.style.display = "block";

    } else {

        noResults.style.display = "none";

    }


    /* Sorting */

    sortArtists(visibleArtists);

}


/* ================= CATEGORY TABS ================= */

categoryButtons.forEach(function(button) {

    button.addEventListener("click", function() {

        categoryButtons.forEach(function(btn) {

            btn.classList.remove("active");

        });

        this.classList.add("active");

        selectedCategory =
            this.dataset.category;

        filterArtists();

    });

});


/* ================= SEARCH ================= */

searchInput.addEventListener(
    "input",
    filterArtists
);


/* ================= CLEAR SEARCH ================= */

clearSearch.addEventListener(
    "click",
    function() {

        searchInput.value = "";

        filterArtists();

        searchInput.focus();

    }
);


/* ================= APPLY FILTER ================= */

applyFilter.addEventListener(
    "click",
    function() {

        filterArtists();

    }
);


/* ================= RESET FILTERS ================= */

resetFilters.addEventListener(
    "click",
    function() {

        searchInput.value = "";

        genreFilter.value = "all";

        cityFilter.value = "all";

        languageFilter.value = "all";

        sortFilter.value = "default";

        selectedCategory = "all";


        categoryButtons.forEach(function(button) {

            button.classList.remove("active");

        });

        categoryButtons[0].classList.add("active");


        filterArtists();

    }
);


/* ================= SORT ================= */

sortFilter.addEventListener(
    "change",
    filterArtists
);


function sortArtists(items) {

    const sortValue =
        sortFilter.value;


    if (sortValue === "default") {
        return;
    }


    items.sort(function(a, b) {

        const nameA =
            a.dataset.name.toLowerCase();

        const nameB =
            b.dataset.name.toLowerCase();


        if (sortValue === "az") {

            return nameA.localeCompare(nameB);

        }


        if (sortValue === "za") {

            return nameB.localeCompare(nameA);

        }

    });


    items.forEach(function(item) {

        artistsGrid.appendChild(item);

    });

}


/* ================= VIEW BUTTONS ================= */

const viewButtons =
    document.querySelectorAll(".view-btn");


viewButtons.forEach(function(button, index) {

    button.addEventListener("click", function() {

        viewButtons.forEach(function(btn) {

            btn.classList.remove("active");

        });

        this.classList.add("active");


        if (index === 0) {

            // Grid View

            artistsGrid.classList.remove(
                "list-view"
            );

            artistItems.forEach(function(item) {

                item.className =
                    "col-md-6 col-xl-4 artist-item";

            });

        } else {

            // List View

            artistsGrid.classList.add(
                "list-view"
            );

            artistItems.forEach(function(item) {

                item.className =
                    "col-12 artist-item";

            });

        }

    });

});


/* ================= INITIAL LOAD ================= */

filterArtists();
```
