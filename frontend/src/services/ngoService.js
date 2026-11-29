import { parseServiceResponse, reportServiceError } from "./errorFeedback.js";
import {
  localIssueHandoverCode,
  localGetHandoverCodes,
  getStore,
} from "./localStore.js";

export async function issueHandoverCode(idToken, staffUser) {
  try {
    if (idToken) {
      const res = await fetch("/api/ngo/issue-handover-code", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${idToken}`,
          "Content-Type": "application/json",
        },
      }).catch(() => null);

      if (res && res.ok) {
        const data = await parseServiceResponse(res, "issueHandoverCode response");
        if (data && data.ok) return data;
      }
    }
  } catch (error) {
    reportServiceError(error, "issueHandoverCode");
  }

  // Local fallback
  const store = getStore();
  const orgId = staffUser?.orgId || store.currentUser?.orgId || 'org-asha';
  const result = localIssueHandoverCode(orgId, staffUser || store.currentUser);
  if (!result.ok) return result;
  return {
    ok: true,
    code: result.code.code,
    expiresAt: result.code.expiresAt,
    issuedAt: result.code.createdAt,
    status: result.code.status,
    issuedByOrgId: orgId,
  };
}

export async function fetchAssociatedMembers(activeOrgId) {
  try {
    // Check local store
    const store = getStore();
    const members = store.users
      .filter((u) => u.role === 'member' && (!activeOrgId || u.associatedOrgId === activeOrgId))
      .map((u) => ({
        id: u.uid,
        memberId: u.uid,
        nickname: u.nickname,
        avatarId: u.avatarId,
        joinedDate: u.joinedDate || 'Nov 2026',
        status: u.status || 'Active',
        district: u.district || 'Nepal',
        interests: u.interests || [],
        communityOptIn: Boolean(u.communityOptIn),
        caseWorkerName: u.caseWorkerName || 'Assigned Caseworker',
      }));

    return { ok: true, members };
  } catch (err) {
    reportServiceError(err, "fetchAssociatedMembers");
    return { ok: false, error: err.message, members: [] };
  }
}

export function fetchHandoverCodes(orgId) {
  return localGetHandoverCodes(orgId);
}
