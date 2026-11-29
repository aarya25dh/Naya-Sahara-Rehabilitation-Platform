/**
 * Notice Service — Naya Sahara
 * Handles notice operations with seamless fallback to localStore.
 */

import { parseServiceResponse, reportServiceError } from './errorFeedback.js'
import {
  localGetNotices,
  localCreateNotice,
  localApproveNotice,
  localRejectNotice,
  localUpdateNotice,
  localDeleteNotice,
} from './localStore.js'

export async function fetchPublicNotices() {
  try {
    const res = await fetch("/api/notices", {
      method: "GET",
      headers: { Accept: "application/json" },
    }).catch(() => null);

    if (res && res.ok) {
      const data = await parseServiceResponse(res, 'fetchPublicNotices response');
      if (data && data.ok && Array.isArray(data.notices) && data.notices.length > 0) {
        return { ok: true, notices: data.notices };
      }
    }
  } catch (err) {
    reportServiceError(err, 'fetchPublicNotices');
  }

  const all = localGetNotices();
  // Filter for published & approved
  const published = all.filter(
    (n) => (n.status === 'approved' || n.publicationStatus === 'published') && n.status !== 'archived'
  );
  return { ok: true, notices: published };
}

export async function fetchOrgNotices(idToken, orgId) {
  try {
    if (idToken) {
      const res = await fetch("/api/notices?scope=mine", {
        method: "GET",
        headers: { Authorization: `Bearer ${idToken}`, Accept: "application/json" },
      }).catch(() => null);

      if (res && res.ok) {
        const data = await parseServiceResponse(res, 'fetchOrgNotices response');
        if (data && data.ok && Array.isArray(data.notices)) {
          return { ok: true, notices: data.notices };
        }
      }
    }
  } catch (err) {
    reportServiceError(err, 'fetchOrgNotices');
  }

  const all = localGetNotices();
  const orgNotices = all.filter((n) => !orgId || n.orgId === orgId || n.source === 'ngo');
  return { ok: true, notices: orgNotices };
}

export async function fetchAdminNotices(idToken) {
  try {
    if (idToken) {
      const res = await fetch("/api/admin/notices", {
        method: "GET",
        headers: { Authorization: `Bearer ${idToken}`, Accept: "application/json" },
      }).catch(() => null);

      if (res && res.ok) {
        const data = await parseServiceResponse(res, 'fetchAdminNotices response');
        if (data && data.ok && Array.isArray(data.notices)) {
          return { ok: true, notices: data.notices };
        }
      }
    }
  } catch (err) {
    reportServiceError(err, 'fetchAdminNotices');
  }

  const all = localGetNotices();
  return { ok: true, notices: all };
}

export async function createNoticeApi(idToken, noticeData) {
  try {
    if (idToken) {
      const res = await fetch("/api/notices", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${idToken}` },
        body: JSON.stringify(noticeData),
      }).catch(() => null);

      if (res && res.ok) {
        const data = await parseServiceResponse(res, 'createNoticeApi response');
        if (data && data.ok) return data;
      }
    }
  } catch (err) {
    reportServiceError(err, 'createNoticeApi');
  }

  return localCreateNotice(noticeData);
}

export async function updateNoticeApi(idToken, noticeId, noticeData) {
  try {
    if (idToken) {
      const res = await fetch(`/api/notices/${noticeId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${idToken}` },
        body: JSON.stringify(noticeData),
      }).catch(() => null);

      if (res && res.ok) {
        const data = await parseServiceResponse(res, 'updateNoticeApi response');
        if (data && data.ok) return data;
      }
    }
  } catch (err) {
    reportServiceError(err, 'updateNoticeApi');
  }

  return localUpdateNotice(noticeId, noticeData);
}

export async function deleteNoticeApi(idToken, noticeId) {
  try {
    if (idToken) {
      const res = await fetch(`/api/notices/${noticeId}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${idToken}` },
      }).catch(() => null);

      if (res && res.ok) {
        const data = await parseServiceResponse(res, 'deleteNoticeApi response');
        if (data && data.ok) return data;
      }
    }
  } catch (err) {
    reportServiceError(err, 'deleteNoticeApi');
  }

  return localDeleteNotice(noticeId);
}

export async function adminModerateNotice(idToken, noticeId, action, rejectionReason) {
  try {
    if (idToken) {
      const res = await fetch(`/api/admin/notices/${noticeId}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${idToken}` },
        body: JSON.stringify({ action, rejectionReason }),
      }).catch(() => null);

      if (res && res.ok) {
        const data = await parseServiceResponse(res, 'adminModerateNotice response');
        if (data && data.ok) return data;
      }
    }
  } catch (err) {
    reportServiceError(err, 'adminModerateNotice');
  }

  if (action === 'approve') {
    return localApproveNotice(noticeId);
  }
  if (action === 'reject') {
    return localRejectNotice(noticeId, rejectionReason);
  }
  return { ok: false, error: 'Unknown action' };
}

export async function createGovNoticeApi(idToken, noticeData) {
  try {
    if (idToken) {
      const res = await fetch("/api/admin/notices", {
        method: "POST",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${idToken}` },
        body: JSON.stringify(noticeData),
      }).catch(() => null);

      if (res && res.ok) {
        const data = await parseServiceResponse(res, 'createGovNoticeApi response');
        if (data && data.ok) return data;
      }
    }
  } catch (err) {
    reportServiceError(err, 'createGovNoticeApi');
  }

  return localCreateNotice({ ...noticeData, source: 'gov', sourceType: 'government', status: 'approved' });
}

export async function withdrawNoticeApi(idToken, noticeId) {
  return localUpdateNotice(noticeId, { status: 'draft', publicationStatus: 'draft', reviewStatus: 'none' });
}
