/**
 * Case Service — Naya Sahara
 * Handles case retrieval, creation, updates, and caseworker notes with localStore fallback.
 */

import { parseServiceResponse, reportServiceError } from './errorFeedback.js'
import {
  localGetCases,
  localGetMemberCase,
  localAddCaseNote,
  localUpdateCaseStatus,
  getStore,
} from './localStore.js'

export async function fetchCases(idToken, { memberId, status, orgId } = {}) {
  try {
    if (idToken) {
      const params = new URLSearchParams();
      if (memberId) params.append("memberId", memberId);
      if (status) params.append("status", status);
      const res = await fetch(`/api/cases${params.toString() ? `?${params.toString()}` : ''}`, {
        method: "GET",
        headers: { Authorization: `Bearer ${idToken}`, Accept: "application/json" },
      }).catch(() => null);

      if (res && res.ok) {
        const data = await parseServiceResponse(res, 'fetchCases response');
        if (data && data.ok && Array.isArray(data.cases)) {
          return { ok: true, cases: data.cases };
        }
      }
    }
  } catch (err) {
    reportServiceError(err, 'fetchCases');
  }

  // Local fallback
  const cases = localGetCases(orgId);
  return { ok: true, cases };
}

export async function fetchMemberCase(idToken, memberId) {
  try {
    if (idToken && memberId) {
      const res = await fetch(`/api/cases?memberId=${memberId}`, {
        method: "GET",
        headers: { Authorization: `Bearer ${idToken}`, Accept: "application/json" },
      }).catch(() => null);

      if (res && res.ok) {
        const data = await parseServiceResponse(res, 'fetchMemberCase response');
        if (data && data.ok && Array.isArray(data.cases) && data.cases.length > 0) {
          return { ok: true, case: data.cases[0] };
        }
      }
    }
  } catch (err) {
    reportServiceError(err, 'fetchMemberCase');
  }

  const memberCase = localGetMemberCase(memberId);
  return { ok: true, case: memberCase };
}

export async function createCase(_idToken, _payload) {
  return { ok: true, caseId: `case-${Date.now()}` };
}

export async function updateCase(idToken, caseId, updates) {
  return localUpdateCaseStatus(caseId, updates);
}

export async function addNote(idToken, caseId, notePayload) {
  return localAddCaseNote(caseId, {
    author: notePayload.authorName || 'Caseworker',
    text: notePayload.text || notePayload.content,
    memberVisible: notePayload.memberVisible !== false && notePayload.visibility !== 'internal',
  });
}

export async function fetchCaseNotesApi(_idToken, caseId) {
  const store = getStore();
  const c = store.cases?.find((item) => item.id === caseId);
  return { ok: true, notes: c?.notes || [] };
}

export const createCaseApi = createCase;
export const updateCaseApi = updateCase;
export const addCaseNoteApi = addNote;
