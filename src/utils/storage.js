// LocalStorage utility functions for session and data management

const STORAGE_KEYS = {
  SESSION: 'ticketapp_session',
  TICKETS: 'ticketapp_tickets',
};

/**
 * Get session data from localStorage
 * @returns {Object|null} Session object or null if not found
 */
export const getSession = () => {
  try {
    const session = localStorage.getItem(STORAGE_KEYS.SESSION);
    return session ? JSON.parse(session) : null;
  } catch (error) {
    console.error('Error reading session:', error);
    return null;
  }
};

/**
 * Set session data in localStorage
 * @param {Object} sessionData - Session data to store
 */
export const setSession = (sessionData) => {
  try {
    localStorage.setItem(STORAGE_KEYS.SESSION, JSON.stringify(sessionData));
  } catch (error) {
    console.error('Error setting session:', error);
  }
};

/**
 * Clear session from localStorage
 */
export const clearSession = () => {
  try {
    localStorage.removeItem(STORAGE_KEYS.SESSION);
  } catch (error) {
    console.error('Error clearing session:', error);
  }
};

/**
 * Check if user is authenticated
 * @returns {boolean}
 */
export const isAuthenticated = () => {
  const session = getSession();
  return !!session && !!session.token;
};

/**
 * Get tickets from localStorage
 * @returns {Array} Array of tickets
 */
export const getTickets = () => {
  try {
    const tickets = localStorage.getItem(STORAGE_KEYS.TICKETS);
    return tickets ? JSON.parse(tickets) : [];
  } catch (error) {
    console.error('Error reading tickets:', error);
    return [];
  }
};

/**
 * Save tickets to localStorage
 * @param {Array} tickets - Array of tickets to save
 */
export const saveTickets = (tickets) => {
  try {
    localStorage.setItem(STORAGE_KEYS.TICKETS, JSON.stringify(tickets));
  } catch (error) {
    console.error('Error saving tickets:', error);
  }
};

/**
 * Generate unique ID for tickets
 * @returns {string} Unique ID
 */
export const generateId = () => {
  return `ticket_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
};