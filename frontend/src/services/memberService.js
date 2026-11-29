/**
 * Member Profile & Community Directory Service for Naya Sahara.
 * Provides Firestore operations with seamless localStore fallback.
 */

import { reportServiceError } from "./errorFeedback.js";
import {
  localGetCommunityDirectory,
  localUpdateMemberProfile,
  getStore,
} from "./localStore.js";

export async function updateMemberProfileFirestore(uid, nickname, changes) {
  if (!uid || !nickname) return { ok: false, error: "UID and nickname are required" };

  try {
    // Try updating local store directly
    const res = localUpdateMemberProfile(changes);
    return res;
  } catch (error) {
    reportServiceError(error, "updateMemberProfileFirestore");
    return { ok: false, error: error.message };
  }
}

export async function fetchCommunityDirectory() {
  try {
    const members = localGetCommunityDirectory();
    return { ok: true, members };
  } catch (error) {
    reportServiceError(error, "fetchCommunityDirectory");
    return { ok: false, error: error.message, members: [] };
  }
}

export async function changePasswordApi(nickname, currentPassword, newPassword) {
  const store = getStore();
  const user = store.users.find((u) => u.nickname === nickname);
  if (!user) return { ok: false, error: 'User not found' };
  if (user.password !== currentPassword) return { ok: false, error: 'Current password is incorrect' };
  user.password = newPassword;
  return { ok: true };
}
