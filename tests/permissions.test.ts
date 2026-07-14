import { describe, expect, it } from "vitest";
import { hasPermission } from "../lib/permissions";
describe("роли организации", () => {
  it("OWNER имеет полный доступ", () => { expect(hasPermission("OWNER", "organization:delete")).toBe(true); expect(hasPermission("OWNER", "members:manage")).toBe(true); });
  it("ADMIN не удаляет организацию", () => { expect(hasPermission("ADMIN", "organization:delete")).toBe(false); expect(hasPermission("ADMIN", "invoices:manage")).toBe(true); });
  it("MANAGER не управляет участниками и счетами", () => { expect(hasPermission("MANAGER", "members:manage")).toBe(false); expect(hasPermission("MANAGER", "invoices:manage")).toBe(false); expect(hasPermission("MANAGER", "deals:manage")).toBe(true); });
});
