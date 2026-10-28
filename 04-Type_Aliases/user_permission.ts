type Role = "admin" | "editor" | "viewer";

interface SystemUser {
  username: string;
  role: Role;
}

const getPermissions = (user: SystemUser): string => {
  if (user.role === "admin") {
    return "Full Access";
  }
  return "Restricted Access";
};

let newUser: SystemUser = {
  username: "Storm",
  role: "admin",
};

console.log(getPermissions(newUser));
