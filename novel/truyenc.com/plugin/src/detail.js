load('config.js');

function execute(url) {
    var response = fetch(fullUrl(url));
    if (!response.ok) return Response.error("Không tải được truyện");

    var doc = response.html();
    if (!isAllowed(doc)) return Response.error("Extension không hỗ trợ thể loại này");

    var title = doc.select("h1").first();
    var author = meta(doc, "book:author");
    return Response.success({
        name: title ? title.text() : meta(doc, "og:title"),
        cover: meta(doc, "og:image"),
        author: author,
        description: meta(doc, "og:description"),
        detail: "Tác giả: " + author,
        ongoing: doc.text().indexOf("Tình trạng: Hoàn thành") === -1,
        host: BASE_URL
    });
}
