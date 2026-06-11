function addReview(){

    const text =
        document.getElementById(
            "reviewText"
        ).value;

    let reviews =
        JSON.parse(
            localStorage.getItem(
                "reviews"
            )
        ) || [];

    reviews.push(text);

    localStorage.setItem(
        "reviews",
        JSON.stringify(reviews)
    );

    loadReviews();
}

function loadReviews(){

    const reviews =
        JSON.parse(
            localStorage.getItem(
                "reviews"
            )
        ) || [];

    const container =
        document.getElementById(
            "reviewsContainer"
        );

    container.innerHTML = "";

    reviews.forEach(review => {

        container.innerHTML += `
            <div class="review-card">
                ⭐ ${review}
            </div>
        `;

    });

}

loadReviews();