document.getElementById('form-2fa').addEventListener('submit', function (e) {
    e.preventDefault();
    if (new URLSearchParams(location.search).get('role') === 'admin') {
        changerRole('admin');
        location.href = '../ad-agents/index.html';
    } else {
        changerRole('agent');
        location.href = '../a-centres/index.html';
    }
});
