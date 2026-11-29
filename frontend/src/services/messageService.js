/**
 * messageService.js
 *
 * Frontend service for managing conversations and messages.
 * Communicates with localStore with API fallback.
 */

import {
  localGetConversations,
  localSendConversationRequest,
  localAcceptConversation,
  localDeclineConversation,
  localSendMessage,
  localBlockConversation,
  subscribeToStore,
  getStore,
} from './localStore.js'

export async function getConversations() {
  const store = getStore()
  const currentUserId = store.currentUser?.uid || (store.currentUser?.role === 'org' ? store.currentUser?.orgId : null)
  const role = store.currentUser?.role === 'platform_admin' ? 'admin' : (store.currentUser?.role === 'ngo_admin' ? 'org' : 'member')
  const convs = localGetConversations(currentUserId, role)
  return { ok: true, conversations: convs }
}

export async function sendConversationRequest(params) {
  const store = getStore()
  const currentUserId = store.currentUser?.uid || store.currentUser?.orgId || 'user-1'
  const currentUserName = store.currentUser?.name || store.currentUser?.nickname || 'User'
  const res = localSendConversationRequest({
    ...params,
    currentUserId,
    currentUserName,
  })
  return res
}

export async function updateConversationStatus(params) {
  const { conversationId, action } = params
  if (action === 'accept') {
    return localAcceptConversation(conversationId)
  }
  if (action === 'decline' || action === 'cancel') {
    return localDeclineConversation(conversationId)
  }
  if (action === 'block') {
    return localBlockConversation(conversationId)
  }
  return { ok: true }
}

export async function sendMessage(params) {
  const { conversationId, text, senderId, senderName } = params
  return localSendMessage(conversationId, { senderId, senderName, text })
}

export function subscribeToConversations(userId, onUpdate, _onError) {
  return subscribeToStore((store) => {
    const role = store.currentUser?.role === 'ngo_admin' ? 'org' : 'member'
    const convs = localGetConversations(userId, role)
    onUpdate(convs)
  })
}

export function subscribeToMessages(conversationId, onUpdate, _onError) {
  return subscribeToStore((store) => {
    const conv = store.conversations.find((c) => c.id === conversationId)
    onUpdate(conv?.messages || [])
  })
}
