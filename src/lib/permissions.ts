export const PERMISSIONS = {
	USERS_VIEW: "users:view",
	USERS_CREATE: "users:create",
	USERS_UPDATE: "users:update",
	USERS_DELETE: "users:delete",

	CONTENT_VIEW: "content:view",
	CONTENT_CREATE: "content:create",
	CONTENT_UPDATE: "content:update",
	CONTENT_DELETE: "content:delete",

	PAGE_VIEW: "page:view",
	PAGE_CREATE: "page:create",
	PAGE_UPDATE: "page:update",
	PAGE_DELETE: "page:delete",

	SETTINGS_VIEW: "settings:view",
	SETTINGS_UPDATE: "settings:update",

	TI_VIEW: "ti:view",
	TI_CREATE: "ti:create",
	TI_UPDATE: "ti:update",
	TI_DELETE: "ti:delete",

	MKT_VIEW: "mkt:view",
	MKT_CREATE: "mkt:create",
	MKT_UPDATE: "mkt:update",
	MKT_DELETE: "mkt:delete",

	PDG_VIEW: "pdg:view",
	PDG_CREATE: "pdg:create",
	PDG_UPDATE: "pdg:update",
	PDG_DELETE: "pdg:delete",
} as const;

type Permission = (typeof PERMISSIONS)[keyof typeof PERMISSIONS];

export type Role = "admin" | "ti" | "mkt" | "pdg" | "user";

const generalPermission = [PERMISSIONS.PAGE_VIEW, PERMISSIONS.CONTENT_VIEW];

export const ROLE_PERMISSIONS: Record<Role, Permission[]> = {
	admin: Object.values(PERMISSIONS),

	ti: [PERMISSIONS.USERS_VIEW, PERMISSIONS.CONTENT_VIEW, PERMISSIONS.TI_VIEW],

	mkt: generalPermission,

	pdg: generalPermission,

	user: generalPermission,
};

export function hasPermission(role: Role, permission: Permission): boolean {
	return (ROLE_PERMISSIONS[role] as readonly Permission[]).includes(permission);
}

export function hasAnyPermission(
	role: Role,
	permissions: Permission[],
): boolean {
	return permissions.some((p) => hasPermission(role, p));
}

export function hasAllPermissions(
	role: Role,
	permissions: Permission[],
): boolean {
	return permissions.every((p) => hasPermission(role, p));
}

export function isDepartment(role: Role): role is "ti" | "mkt" | "pdg" {
	return ["ti", "mkt", "pdg"].includes(role);
}

export function getDepartmentName(role: Role): string {
	const names: Record<Role, string> = {
		admin: "Administrador",
		ti: "Tecnologia da Informação",
		mkt: "Marketing",
		pdg: "Pedagógico",
		user: "Usuário",
	};
	return names[role];
}
