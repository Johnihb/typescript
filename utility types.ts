interface college{
  name: string;
  location: string;
  students: string[];
  phone : number;
  branch: string;
  [key: string]: string | string[] | number;
}

/*      ********* Partial *********     */
let college1: Partial <college> = {
  name: "ABC College",
  location: "New York",
  students: ["Alice", "Bob", "Charlie"],
  phone: 1234567890,
  established: 1990
};


function getCollegeInfo(college: Partial<college>): string {
  return `College Name: ${college.name || "Unknown"}
Location: ${college.location || "Unknown"}
Students: ${college.students?.join(", ") || "Unknown"}
Phone: ${college.phone || 0}
Branch: ${college.branch || "Unknown"}`;
}

let info = getCollegeInfo({name: "ABC College" , location: "New York" , students: ["Alice", "Bob", "Charlie"]});

console.log(info);


/** ********* Required(alll data required) ********* */

function getRequiredCollegeInfo(college: Required <college>): string {
  return `College Name: ${college.name}
Location: ${college.location}
Students: ${college.students.join(", ")}
Phone: ${college.phone}
Branch: ${college.branch}`;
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
let readonlyCollegeInfo: Readonly<college> = {
  name: "ABC College",
  location: "New York",
  students: ["Alice", "Bob", "Charlie"],
  phone: 1234567890,
  branch: "Computer Science"
};


/* ********* Pick ********* */
// pick only selected properties from the interface
function getPickedCollegeInfo(college: Pick<college, "name" | "location">): string {
  return `College Name: ${college.name}
Location: ${college.location}`;
}

let getPickedCollegeInfoObj:Pick<college, "name" | "location"> = {
  name: "ABC College",
  location: "New York",
  // branch: "Computer Science"
};


/* ********* Omit ********* */
// omit selected properties from the interface i.e removes the specified properties

let getOmittedCollegeInfoObj: Omit<college, "branch"> = {
  name: "ABC College",
  location: "New York",
  students: ["Alice", "Bob", "Charlie"],
  phone: 1234567890
};

console.log(getOmittedCollegeInfoObj);


/* ********* exclude *********** */
type ApiStatus = "success" | "error" | "loading" | "pending";

let apiStatus: Exclude <ApiStatus, "pending"> = "success";
apiStatus = "error";
apiStatus = "loading";
apiStatus = "loading";
// apiStatus = "pending";


/* ********* extract *********** */
let apiStatus2:Extract<ApiStatus, "success" | "error"> = "success";
apiStatus2 = "error";
// apiStatus2 = "loading";
// apiStatus2 = "pending";



/* ********* no nullable *********** */
type random = string |undefined |null | string[];

let random1: NonNullable<random> = "hello";
// let random2: NonNullable<random> = null;


/* ********* record *********** */
// helps to use as a object
type siteMan = "admin" | "user" | "guest";

let sideRoll:siteMan = "admin";
// let sideRoll2:siteMan = "manager";
let sideRoll3:Record<siteMan , string> = {
  admin: "Admin User",
  user: "Regular User",
  guest: "Guest User"
};