load('config.js');

function execute() {
    return Response.success(ALLOWED.map(function (g) {
        return { title: g[0], input: g[1], script: "gen.js" };
    }));
}
