load('config.js');

function execute(url) {
    var response = fetch(fullUrl(url));
    if (!response.ok) return Response.error("Không tải được chương");

    var doc = response.html();
    doc.select("script, style, ins, iframe").remove();

    // Chọn khung chứa nhiều chữ truyện nhất
    var best = null;
    var bestLength = 0;
    doc.select("div, article").forEach(function (e) {
        var length = (e.select("> p").text() + "").length + (e.ownText() + "").length;
        if (length > bestLength) {
            best = e;
            bestLength = length;
        }
    });

    if (!best) return Response.error("Không tìm thấy nội dung chương");
    return Response.success(best.html());
}
