import React from 'react';
import TicketCard from './TicketCard';
import './TicketList.css';

/**
 * Ticket list component
 * @param {Object} props - Component props
 * @param {Array} props.tickets - Array of tickets
 * @param {function} props.onEdit - Edit handler
 * @param {function} props.onDelete - Delete handler
 */
const TicketList = ({ tickets, onEdit, onDelete }) => {
  if (!tickets || tickets.length === 0) {
    return (
      <div className="ticket-list-empty">
        <p>No tickets found. Create your first ticket to get started!</p>
      </div>
    );
  }

  return (
    <div className="ticket-list">
      {tickets.map((ticket) => (
        <TicketCard
          key={ticket.id}
          ticket={ticket}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
};

export default TicketList;
