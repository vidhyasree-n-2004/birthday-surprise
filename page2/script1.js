
// =================================
// PAGE 02 - SCROLL REVEAL ANIMATION
// =================================

const memoryCards = document.querySelectorAll(".favourite-card");

const observer = new IntersectionObserver(

    function(entries) {

        entries.forEach(function(entry) {

            if (entry.isIntersecting) {

                entry.target.classList.add("show");

                observer.unobserve(entry.target);

            }

        });

    },

    {
        threshold: 0.15
    }

);


// Observe every memory card

memoryCards.forEach(function(card) {

    observer.observe(card);

});
