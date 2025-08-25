/*      ********* Partial *********     */
var college1 = {
    name: "ABC College",
    location: "New York",
    students: ["Alice", "Bob", "Charlie"],
    phone: 1234567890,
    established: 1990
};
function getCollegeInfo(college) {
    var _a;
    return "College Name: ".concat(college.name || "Unknown", "\nLocation: ").concat(college.location || "Unknown", "\nStudents: ").concat(((_a = college.students) === null || _a === void 0 ? void 0 : _a.join(", ")) || "Unknown", "\nPhone: ").concat(college.phone || 0, "\nBranch: ").concat(college.branch || "Unknown");
}
var info = getCollegeInfo({ name: "ABC College", location: "New York", students: ["Alice", "Bob", "Charlie"] });
console.log(info);
/** ********* Required(alll data required) ********* */
function getRequiredCollegeInfo(college) {
    return "College Name: ".concat(college.name, "\nLocation: ").concat(college.location, "\nStudents: ").concat(college.students.join(", "), "\nPhone: ").concat(college.phone, "\nBranch: ").concat(college.branch);
}
getRequiredCollegeInfo({
    name: "ABC College",
    location: "New York",
    students: ["Alice", "Bob", "Charlie"],
    phone: 1234567890,
    branch: "Computer Science"
});
/* ********* Readonly ********* */
// can't modify readonly properties
var readonlyCollegeInfo = {
    name: "ABC College",
    location: "New York",
    students: ["Alice", "Bob", "Charlie"],
    phone: 1234567890,
    branch: "Computer Science"
};
/* ********* Pick ********* */
// pick only selected properties from the interface
function getPickedCollegeInfo(college) {
    return "College Name: ".concat(college.name, "\nLocation: ").concat(college.location);
}
var getPickedCollegeInfoObj = {
    name: "ABC College",
    location: "New York",
    // branch: "Computer Science"
};
/* ********* Omit ********* */
// omit selected properties from the interface i.e removes the specified properties
var getOmittedCollegeInfoObj = {
    name: "ABC College",
    location: "New York",
    students: ["Alice", "Bob", "Charlie"],
    phone: 1234567890
};
console.log(getOmittedCollegeInfoObj);
var apiStatus = "success";
apiStatus = "error";
apiStatus = "loading";
apiStatus = "loading";
// apiStatus = "pending";
/* ********* extract *********** */
var apiStatus2 = "success";
apiStatus2 = "error";
var random1 = "hello";
var sideRoll = "admin";
// let sideRoll2:siteMan = "manager";
var sideRoll3 = {
    admin: "Admin User",
    user: "Regular User",
    guest: "Guest User"
};
