var userNameSpace;
(function (userNameSpace) {
    var url = 'www.random.com';
    var Auth = /** @class */ (function () {
        function Auth() {
        }
        Auth.prototype.Login = function () {
            console.log("User logged in at ", url);
        };
        return Auth;
    }());
    userNameSpace.Auth = Auth;
    function Logout() {
        console.log("User logged out");
    }
    userNameSpace.Logout = Logout;
})(userNameSpace || (userNameSpace = {}));
var AdminNamespace;
(function (AdminNamespace) {
    var Auth = /** @class */ (function () {
        function Auth() {
        }
        Auth.prototype.Login = function () {
            console.log("Admin logged in");
        };
        return Auth;
    }());
    AdminNamespace.Auth = Auth;
    function Logout() {
        console.log("Admin logged out");
    }
    AdminNamespace.Logout = Logout;
})(AdminNamespace || (AdminNamespace = {}));
var userA = new userNameSpace.Auth();
userA.Login();
var adminA = new AdminNamespace.Auth();
adminA.Login();
