import cookies from 'js-cookie'

const tokenKey = 'assetsToken'
const ticketKey = 'session_token'

export function getToken() {
  return cookies.get(tokenKey)
}

export function setToken(token) {
  return cookies.set(tokenKey, token)
}

export function removeToken() {
  return cookies.remove(tokenKey)
}

export function getTicket() {
  return sessionStorage.getItem(ticketKey)
}

export function setTicket(ticket) {
  return sessionStorage.setItem(ticketKey, ticket)
}

export function removeTicket() {
  return sessionStorage.removeItem(ticketKey)
}
