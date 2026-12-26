function execute() {
    return Response.success([
        { title: "Truyện ma", input: "tim-truyen-ma", script: "gen.js" },
        { title: "Kinh dị", input: "truyen-kinh-di", script: "gen.js" },
        { title: "Truyện cười", input: "tim-truyen-cuoi", script: "gen.js" },
        { title: "Kiếm hiệp", input: "truyen-kiem-hiep", script: "gen.js" }
    ]);
}
