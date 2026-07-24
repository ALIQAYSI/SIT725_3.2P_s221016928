function displayCards(places) {
    const cardSection = document.getElementById("card-section");

    cardSection.innerHTML = "";

    places.forEach((place) => {
        cardSection.innerHTML += `
            <div class="col s12 m4">
                <div class="card">
                    <div class="card-image">
                        <img src="${place.image}" alt="${place.title}">
                    </div>

                    <div class="card-content">
                        <span class="card-title">${place.title}</span>
                        <p>${place.description}</p>
                    </div>
                </div>
            </div>
        `;
    });
}

fetch("/api/places")
    .then((response) => response.json())
    .then((result) => {
        displayCards(result.data);
    })
    .catch((error) => {
        console.log("Error loading tourist places:", error);
    });

document.addEventListener("DOMContentLoaded", () => {
    const button = document.getElementById("exploreBtn");

    if (button) {
        button.addEventListener("click", () => {
            alert("Welcome! Enjoy exploring Saudi tourist places.");
        });
    }
});