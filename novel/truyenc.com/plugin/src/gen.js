load('config.js');

function execute(url, page) {
    var current = page ? parseInt(page, 10) : 1;
    var response = fetch(fullUrl(url) + "?page=" + current);
    if (!response.ok) return Response.error("Không tải được danh sách");

    var doc = response.html();
    var list = [];
    doc.select("a[href*='/truyen/'][title]").forEach(function (a) {
        var img = a.select("img").first();
        if (!img) return;
        list.push({
            name: a.attr("title"),
            link: fullUrl(a.attr("href") + ""),
            cover: img.attr("data-src") || img.attr("src"),
            host: BASE_URL
        });
    });

    var more = doc.select("a[href$='?page=" + (current + 1) + "']").size() > 0;
    return Response.success(list, more ? "" + (current + 1) : null);
}
