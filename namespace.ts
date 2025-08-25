namespace userNameSpace{
  const url = 'www.random.com'
  export class Auth{
     Login(){
      console.log("User logged in at ", url);
    }
  }

  export function Logout(){
    console.log("User logged out");
  }
}

namespace AdminNamespace {
  export class Auth {
     Login() {
      console.log("Admin logged in");
    }
  }

  export function Logout() {
    console.log("Admin logged out");
  }
}

let userA = new userNameSpace.Auth();
userA.Login();

let adminA = new AdminNamespace.Auth();
adminA.Login();
