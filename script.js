const shareBtn = document.getElementById('shareBtn');

shareBtn.addEventListener('click', async function() {
    const shareData = {
        title: 'Undangan Digital',
        text: 'Silakan buka undangan digital saya di link berikut:',
        url: window.location.href // Ini akan otomatis mengambil link Netlify nanti
    };

    if (navigator.share) {
        try {
            await navigator.share(shareData);
        } catch (err) {
            console.log('Berbagi dibatalkan:', err);
        }
    } else {
        // Jika di laptop, link akan dicopy otomatis
        try {
            await navigator.clipboard.writeText(window.location.href);
            alert('Link undangan berhasil disalin!');
        } catch (err) {
            alert('Gagal menyalin link.');
        }
    }
});