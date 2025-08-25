function test() {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            console.log("Testing...");
            resolve("Test complete");
        }, 1000);
    });
}
test().then(function (data) {
    console.log(data);
    test2();
});
function test2() {
    console.log("Testing2...");
}
function check() {
    return new Promise(function (resolve, reject) {
        setTimeout(function () {
            resolve({
                name: "John Doe",
                id: 123,
                pass: true
            });
        }, 1000);
    });
}
