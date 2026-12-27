/* =====================================================================
   روابط حسابات السوشيال — ده المكان الوحيد اللي بيتعدّل فيه اللينك.
   عدّل اللينك هنا، احفظ، والفوتر في كل الصفحات هيتحدّث لوحده.
   لو حساب مش موجود (أو موقوف مؤقتًا): سيب القيمة فاضية '' —
   الأيقونة بتاعته مش هتظهر خالص بدل ما تودّي على حساب ميت.
   ===================================================================== */
window.ACADEMY_SOCIAL = {
    youtube:  'https://www.youtube.com/@raouf_academy',
    tiktok:   'https://www.tiktok.com/@nextacademy_ksa',
    x:        'https://x.com/raouf_academy',
    facebook: 'https://www.facebook.com/profile.php?id=61582757079249'
};

(function () {
    var social = window.ACADEMY_SOCIAL || {};
    var rules = [
        { key: 'youtube', test: /youtube\.com|youtu\.be/i },
        { key: 'tiktok', test: /tiktok\.com/i },
        { key: 'x', test: /(^|\.|\/\/)(x|twitter)\.com/i },
        { key: 'facebook', test: /facebook\.com|fb\.me/i }
    ];

    function keyFor(href) {
        for (var i = 0; i < rules.length; i++) {
            if (rules[i].test.test(href)) return rules[i].key;
        }
        return null;
    }

    function apply() {
        var links = document.querySelectorAll('a[href]');
        for (var i = 0; i < links.length; i++) {
            var a = links[i];
            var key = keyFor(a.getAttribute('href') || '');
            if (!key) continue;
            var url = social[key];
            if (typeof url === 'string' && url.trim()) {
                a.setAttribute('href', url.trim());
                a.setAttribute('target', '_blank');
                a.setAttribute('rel', 'noopener');
            } else if (a.parentNode) {
                a.parentNode.removeChild(a);
            }
        }
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', apply);
    } else {
        apply();
    }
})();
