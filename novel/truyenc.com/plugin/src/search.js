load('config.js');

// Tìm theo tên trong các danh sách truyện ma, truyện cười, kiếm hiệp
function execute(key, page) {
    var word = (key + "").toLowerCase();
    var list = [];
    var seen = {};
    ["tim-truyen-ma", "tim-truyen-cuoi", "truyen-kiem-hiep"].forEach(function (slug) {
        for (var p = 1; p <= 10; p++) {
            var response = fetch(BASE_URL + "/" + slug + "?page=" + p);
            if (!response.ok) break;
            var doc = response.html();
            doc.select("a[href*='/truyen/'][title]").forEach(function (a) {
                var img = a.select("img").first();
                var name = a.attr("title") + "";
                var link = fullUrl(a.attr("href") + "");
                if (!img || seen[link] || name.toLowerCase().indexOf(word) === -1) return;
                seen[link] = true;
                list.push({ name: name, link: link, cover: img.attr("data-src") || img.attr("src"), host: BASE_URL });
            });
            if (doc.select("a[href$='?page=" + (p + 1) + "']").size() === 0) break;
        }
    });
    return Response.success(list);
}
