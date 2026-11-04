type UserRole = "admin" | "editor" | "viewer";

interface RolePermissions {
  canWrite: boolean;
  canDelete: boolean;
}

const roleConfig: Record<UserRole, RolePermissions> = {
  admin: {
    canWrite: true,
    canDelete: true,
  },
  editor: {
    canWrite: true,
    canDelete: false,
  },
  viewer: {
    canWrite: false,
    canDelete: true,
  },
};
