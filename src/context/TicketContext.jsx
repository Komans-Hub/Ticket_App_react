import React, { createContext, useState, useEffect, useCallback } from 'react';
import { getTickets, saveTickets, generateId } from '../utils/storage';

export const TicketContext = createContext();

export const TicketProvider = ({ children }) => {
  const [tickets, setTickets] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Load tickets from localStorage on mount
  useEffect(() => {
    try {
      const storedTickets = getTickets();
      setTickets(storedTickets);
    } catch (err) {
      setError('Failed to load tickets');
      console.error(err);
    } finally {
      setLoading(false);
    }
  }, []);

  /**
   * Create a new ticket
   * @param {Object} ticketData - Ticket data
   * @returns {Promise} Resolves with created ticket
   */
  const createTicket = useCallback(async (ticketData) => {
    return new Promise((resolve, reject) => {
      // Simulate API delay
      setTimeout(() => {
        try {
          const newTicket = {
            id: generateId(),
            ...ticketData,
            createdAt: new Date().toISOString(),
            updatedAt: new Date().toISOString(),
          };

          const updatedTickets = [...tickets, newTicket];
          setTickets(updatedTickets);
          saveTickets(updatedTickets);
          resolve(newTicket);
        } catch (err) {
          reject(new Error('Failed to create ticket'));
        }
      }, 300);
    });
  }, [tickets]);

  /**
   * Update an existing ticket
   * @param {string} ticketId - Ticket ID
   * @param {Object} updates - Updated ticket data
   * @returns {Promise} Resolves with updated ticket
   */
  const updateTicket = useCallback(async (ticketId, updates) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const ticketIndex = tickets.findIndex((t) => t.id === ticketId);
          
          if (ticketIndex === -1) {
            reject(new Error('Ticket not found'));
            return;
          }

          const updatedTicket = {
            ...tickets[ticketIndex],
            ...updates,
            updatedAt: new Date().toISOString(),
          };

          const updatedTickets = [...tickets];
          updatedTickets[ticketIndex] = updatedTicket;

          setTickets(updatedTickets);
          saveTickets(updatedTickets);
          resolve(updatedTicket);
        } catch (err) {
          reject(new Error('Failed to update ticket'));
        }
      }, 300);
    });
  }, [tickets]);

  /**
   * Delete a ticket
   * @param {string} ticketId - Ticket ID
   * @returns {Promise} Resolves on success
   */
  const deleteTicket = useCallback(async (ticketId) => {
    return new Promise((resolve, reject) => {
      setTimeout(() => {
        try {
          const updatedTickets = tickets.filter((t) => t.id !== ticketId);
          setTickets(updatedTickets);
          saveTickets(updatedTickets);
          resolve();
        } catch (err) {
          reject(new Error('Failed to delete ticket'));
        }
      }, 300);
    });
  }, [tickets]);

  /**
   * Get ticket statistics
   * @returns {Object} Ticket statistics
   */
  const getStats = useCallback(() => {
    return {
      total: tickets.length,
      open: tickets.filter((t) => t.status === 'open').length,
      inProgress: tickets.filter((t) => t.status === 'in_progress').length,
      closed: tickets.filter((t) => t.status === 'closed').length,
    };
  }, [tickets]);

  /**
   * Get a single ticket by ID
   * @param {string} ticketId - Ticket ID
   * @returns {Object|null} Ticket or null if not found
   */
  const getTicketById = useCallback((ticketId) => {
    return tickets.find((t) => t.id === ticketId) || null;
  }, [tickets]);

  const value = {
    tickets,
    loading,
    error,
    createTicket,
    updateTicket,
    deleteTicket,
    getStats,
    getTicketById,
  };

  return (
    <TicketContext.Provider value={value}>{children}</TicketContext.Provider>
  );
};