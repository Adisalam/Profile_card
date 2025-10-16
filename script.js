document.addEventListener('DOMContentLoaded', function () {
    const card = document.getElementById('profile-card');
    if (card) {
        card.addEventListener('click', function (event) {
            const target = event.target;

            if (target.classList.contains('btn-primary')) {

                const url = '#';
                window.open(url, '_blank');
            } else if (target.classList.contains('btn-secondary')) {

                const url = '#';
                window.open(url, '_blank');
            }
        });
    }
});