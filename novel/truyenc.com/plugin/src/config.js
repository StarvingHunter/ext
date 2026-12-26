var BASE_URL = "https://truyenc.com";

var ALLOWED = [
    ["Truyện ma", "tim-truyen-ma"],
    ["Truyện kinh dị", "truyen-kinh-di"],
    ["Truyện ma dài kỳ", "truyen-ma-dai-ky"],
    ["Truyện ma có thật", "truyen-ma-co-that"],
    ["Truyện ma Việt Nam", "truyen-ma-viet-nam"],
    ["Truyện ma Trung Quốc", "truyen-ma-trung-quoc"],
    ["Truyện cười", "tim-truyen-cuoi"],
    ["Truyện cười dân gian", "truyen-cuoi-dan-gian"],
    ["Truyện cười quốc tế", "truyen-cuoi-quoc-te"],
    ["Truyện trạng Quỳnh", "truyen-trang-quynh"],
    ["Truyện kiếm hiệp", "truyen-kiem-hiep"],
    ["Truyện 18+", "tim-truyen-18"]
];

function fullUrl(url) {
    if (url.indexOf("http") === 0) return url;
    return BASE_URL + (url.charAt(0) === "/" ? "" : "/") + url;
}

function isAllowed(doc) {
    var block = doc.select("h6").first();
    if (!block) return false;
    var links = block.select("a");
    if (links.size() === 0) return false;
    for (var i = 0; i < links.size(); i++) {
        var slug = (links.get(i).attr("href") + "").split("?")[0].split("/").pop();
        var ok = false;
        for (var j = 0; j < ALLOWED.length; j++) {
            if (ALLOWED[j][1] === slug) ok = true;
        }
        if (!ok) return false;
    }
    return true;
}

function meta(doc, key) {
    var e = doc.select("meta[property='" + key + "']").first();
    return e ? e.attr("content") + "" : "";
}