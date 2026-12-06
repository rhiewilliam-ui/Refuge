document.getElementById('form-connexion').addEventListener('submit', function (e) {
    e.preventDefault();
    const email = document.getElementById('cx-email').value.toLowerCase();
    if (email.includes('admin')) {
        location.href = '../2fa/index.html?role=admin';
    } else if (email.includes('agent')) {
        location.href = '../2fa/index.html?role=agent';
    } else {
        changerRole('utilisateur');
        location.href = '../u-zones/index.html';
    }
});
