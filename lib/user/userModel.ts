// src/lib/user/userModel.ts
/**
 * User Model
 * 
 * Two distinct account types determined at registration:
 * - individual: Personal decision support (Mirror)
 * - organizational: Institutional early warning (Gen-Invest)
 */

export type AccountType = "individual" | "organizational";
export type UserRole = "admin" | "member" | "viewer";
export type SubscriptionTier = "free" | "pro" | "team" | "enterprise";

export interface User {
  id: string;
  email: string;
  accountType: AccountType;
  createdAt: number;
  
  // Account metadata
  name?: string;
  locale?: "zh" | "de" | "en";
  
  // Individual-specific
  subscription?: SubscriptionTier;
  mirrorAccess?: boolean;
  
  // Organizational-specific
  organizationId?: string;
  organizationName?: string;
  role?: UserRole;
  department?: string;
  
  // System
  lastLogin?: number;
  cockpitId?: string;
}

/**
 * Check user access to features
 */
export function hasAccessToMirror(user: User | null): boolean {
  return user?.accountType === "individual";
}

export function hasAccessToOrgCockpit(user: User | null): boolean {
  return user?.accountType === "organizational";
}

export function hasAccessToGenInvest(user: User | null): boolean {
  return user?.accountType === "organizational";
}

/**
 * Get user's default landing page
 */
export function getUserHomePage(user: User): string {
  return user.accountType === "individual" 
    ? "/mirror" 
    : "/for-organizations/org-cockpit";
}

/**
 * Get default locale
 */
export function getDefaultLocale(): "zh" | "de" | "en" {
  if (typeof navigator !== "undefined") {
    const lang = navigator.language.toLowerCase();
    if (lang.startsWith("zh")) return "zh";
    if (lang.startsWith("de")) return "de";
  }
  return "en";
}

