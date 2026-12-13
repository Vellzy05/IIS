
document.addEventListener("DOMContentLoaded", function () {

    const cards = document.querySelectorAll(".product-card");
    const searchInput = document.querySelector("#search-product");
    const emptyMessage = document.querySelector("#empty-message");
    const backToTop = document.querySelector("#back-to-top");
    const notification = document.querySelector("#notification");



    cards.forEach(function (card, index) {

        card.style.opacity = "0";
        card.style.transform = "translateY(20px)";

        setTimeout(function () {

            card.style.transition = "all 0.5s ease";
            card.style.opacity = "1";
            card.style.transform = "translateY(0)";

        }, index * 120);

    });



    if (searchInput) {

        searchInput.addEventListener("input", function () {

            const keyword = searchInput.value.toLowerCase();
            let visibleProducts = 0;

            cards.forEach(function (card) {

                const name = card.querySelector("h3")
                    .textContent.toLowerCase();

                const description = card.querySelector(".description")
                    .textContent.toLowerCase();

                if (
                    name.includes(keyword) ||
                    description.includes(keyword)
                ) {

                    card.style.display = "block";
                    visibleProducts++;

                } else {

                    card.style.display = "none";

                }

            });

            if (emptyMessage) {

                emptyMessage.style.display =
                    visibleProducts === 0 ? "block" : "none";

            }

        });

    }



    function showNotification(message) {

        notification.textContent = message;
        notification.classList.add("active");

        clearTimeout(window.notificationTimer);

        window.notificationTimer = setTimeout(function () {

            notification.classList.remove("active");

        }, 2500);

    }



    cards.forEach(function (card) {

        card.addEventListener("click", function () {

            const productName = card.querySelector("h3").textContent;

            console.log("Produk dipilih:", productName);

        });

    });



    if (backToTop) {

        window.addEventListener("scroll", function () {

            if (window.scrollY > 300) {

                backToTop.classList.add("show");

            } else {

                backToTop.classList.remove("show");

            }

        });

        backToTop.addEventListener("click", function () {

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }

    const footer = document.querySelector("footer p");

    if (footer) {

        footer.textContent =
            "© " + new Date().getFullYear() +
            " Erles Rendez. All Rights Reserved.";

    }

});
