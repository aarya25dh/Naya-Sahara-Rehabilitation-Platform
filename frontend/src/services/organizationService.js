/**
 * Organization and Staff Service for Naya Sahara.
 * Provides integration with the public directory, organization applications,
 * and Platform Admin review endpoints, with fallback to local store.
 */

import { parseServiceResponse, reportServiceError } from './errorFeedback.js'
import {
  localGetOrganizations,
  localApplyOrganization,
  localReviewOrganization,
} from './localStore.js'

export async function fetchPublicOrganizations() {
  try {
    const res = await fetch("/api/org/list-public", {
      method: "GET",
      headers: { Accept: "application/json" },
    }).catch(() => null);

    if (res && res.ok) {
      const data = await parseServiceResponse(res, 'fetchPublicOrganizations response');
      if (data && data.ok && Array.isArray(data.organizations) && data.organizations.length > 0) {
        return { ok: true, organizations: data.organizations };
      }
    }
  } catch (error) {
    reportServiceError(error, 'fetchPublicOrganizations');
  }

  // Graceful local store fallback
  const orgs = localGetOrganizations();
  return { ok: true, organizations: orgs };
}

export async function submitOrganizationApplication(payload) {
  try {
    const res = await fetch("/api/org/apply", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    }).catch(() => null);

    if (res && res.ok) {
      const data = await parseServiceResponse(res, 'submitOrganizationApplication response');
      if (data && data.ok) return data;
    }
  } catch (error) {
    reportServiceError(error, 'submitOrganizationApplication');
  }

  // Local store execution
  return localApplyOrganization(payload);
}

export async function fetchAdminOrganizations(idToken) {
  try {
    if (idToken) {
      const res = await fetch("/api/admin/organizations", {
        method: "GET",
        headers: { Authorization: `Bearer ${idToken}`, Accept: "application/json" },
      }).catch(() => null);

      if (res && res.ok) {
        const data = await parseServiceResponse(res, 'fetchAdminOrganizations response');
        if (data && data.ok && Array.isArray(data.organizations)) {
          return { ok: true, organizations: data.organizations };
        }
      }
    }
  } catch (error) {
    reportServiceError(error, 'fetchAdminOrganizations');
  }

  const orgs = localGetOrganizations();
  return { ok: true, organizations: orgs };
}

export async function reviewOrganization(idToken, orgId, action, reason) {
  try {
    if (idToken) {
      const res = await fetch("/api/admin/organizations", {
        method: "PATCH",
        headers: { "Content-Type": "application/json", Authorization: `Bearer ${idToken}` },
        body: JSON.stringify({ orgId, action, reason }),
      }).catch(() => null);

      if (res && res.ok) {
        const data = await parseServiceResponse(res, 'reviewOrganization response');
        if (data && data.ok) return data;
      }
    }
  } catch (error) {
    reportServiceError(error, 'reviewOrganization');
  }

  return localReviewOrganization(orgId, { action, reason });
}
