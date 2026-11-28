/**
 * Organization and Staff Service for Naya Sahara.
 * Provides integration with the public directory, organization applications,
 * and Platform Admin review endpoints.
 */

/**
 * Fetches verified public organizations from the backend API.
 * Only verified organizations are returned to guest/unauthenticated users.
 *
 * @returns {Promise<{ ok: boolean, organizations: Array<object>, error?: string }>}
 */
export async function fetchPublicOrganizations() {
  try {
    const res = await fetch("/api/org/list-public", {
      method: "GET",
      headers: {
        Accept: "application/json",
      },
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      return {
        ok: false,
        organizations: [],
        error: data.error || `Failed to fetch organizations (${res.status})`,
      };
    }

    return {
      ok: true,
      organizations: data.organizations || [],
    };
  } catch (error) {
    return {
      ok: false,
      organizations: [],
      error: error.message || "Network error fetching organization directory",
    };
  }
}
/**
 * Submits an organization registration application.
 *
 * @param {object} payload
 * @param {string} payload.name
 * @param {string} payload.location
 * @param {string} [payload.category]
 * @param {string} payload.focus
 * @param {string} [payload.contactPhone]
 * @param {string} payload.contactEmail
 * @param {string} [payload.applicantName]
 * @param {string} payload.applicantPassword
 * @returns {Promise<{ ok: boolean, orgId?: string, status?: string, message?: string, error?: string }>}
 */
export async function submitOrganizationApplication(payload) {
  try {
    const res = await fetch("/api/org/apply", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      return {
        ok: false,
        error: data.error || `Failed to submit application (${res.status})`,
      };
    }

    return {
      ok: true,
      orgId: data.orgId,
      status: data.status,
      message: data.message,
    };
  } catch (error) {
    return {
      ok: false,
      error: error.message || "Network error submitting application",
    };
  }
}

/**
 * Fetches all organizations (pending, verified, rejected, archived) for platform administrators.
 *
 * @param {string} idToken
 * @returns {Promise<{ ok: boolean, organizations: Array<object>, error?: string }>}
 */
export async function fetchAdminOrganizations(idToken) {
  if (!idToken) {
    return { ok: false, organizations: [], error: "Authentication token required" };
  }

  try {
    const res = await fetch("/api/admin/organizations", {
      method: "GET",
      headers: {
        Authorization: `Bearer ${idToken}`,
        Accept: "application/json",
      },
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      return {
        ok: false,
        organizations: [],
        error: data.error || `Failed to fetch admin organizations (${res.status})`,
      };
    }

    return {
      ok: true,
      organizations: data.organizations || [],
    };
  } catch (error) {
    return {
      ok: false,
      organizations: [],
      error: error.message || "Network error fetching administrative directory",
    };
  }
}

/**
 * Executes a platform administrative review action on an organization.
 * Actions: 'approve', 'reject', 'archive', 'restore'.
 *
 * @param {string} idToken
 * @param {object} params
 * @param {string} params.orgId
 * @param {'approve'|'reject'|'archive'|'restore'} params.action
 * @param {string} [params.rejectionReason] Required if action === 'reject'
 * @returns {Promise<{ ok: boolean, orgId?: string, status?: string, error?: string }>}
 */
export async function reviewOrganization(idToken, { orgId, action, rejectionReason }) {
  if (!idToken) {
    return { ok: false, error: "Authentication token required" };
  }

  try {
    const res = await fetch("/api/admin/organizations", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${idToken}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ orgId, action, rejectionReason }),
    });

    const data = await res.json().catch(() => ({}));
    if (!res.ok || !data.ok) {
      return {
        ok: false,
        error: data.error || `Review action failed (${res.status})`,
      };
    }

    return {
      ok: true,
      orgId: data.orgId,
      status: data.status,
      verificationStatus: data.verificationStatus,
    };
  } catch (error) {
    return {
      ok: false,
      error: error.message || "Network error processing administrative review",
    };
  }
}
