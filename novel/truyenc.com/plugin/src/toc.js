load('config.js');

function execute(url) {
    url = fullUrl(url).split("?")[0].replace(/\/$/, "");
    var response = fetch(url);
    if (!response.ok) return Response.error("Không tải được mục lục");

    var doc = response.html();
    if (!isAllowed(doc)) return Response.error("Extension không hỗ trợ thể loại này");

    var slug = url.split("/").pop().replace(/-\d+$/, "");
    var seen = {};
    var chapters = [];
    doc.select("a[href*='/truyen/" + slug + "/'][title]").forEach(function (a) {
        var link = fullUrl(a.attr("href") + "");
        var name = a.attr("title") + "";
        // Bỏ nút "Đọc truyện" và liên kết "Mới nhất" nằm trên danh sách
        if (a.text().indexOf("Chương") !== 0 || seen[link]) return;
        seen[link] = true;
        chapters.push({ name: name, url: link, host: BASE_URL });
    });

    // Thứ tự theo số ID ở cuối link
    chapters.sort(function (a, b) {
        return parseInt(a.url.split("-").pop(), 10) - parseInt(b.url.split("-").pop(), 10);
    });
    return Response.success(chapters);
}
