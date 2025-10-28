import React from 'react';
import Card from '../common/Card';
import Button from '../common/Button';
import './TicketCard.css';

/**
 * Ticket card component
 * @param {Object} props - Component props
 * @param {Object} props.ticket - Ticket data
 * @param {function} props.onEdit - Edit handler
 * @param {function} props.onDelete - Delete handler
 */
const TicketCard = ({ ticket, onEdit, onDelete }) => {
  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
    });
  };

  const getStatusLabel = (status) => {
    return status.replace('_', ' ');
  };

  return (
    <Card className="ticket-card" hoverable>
      <div className="ticket-card-header">
        <h3 className="ticket-title">{ticket.title}</h3>
        <span className={`badge badge-${ticket.status}`}>
          {getStatusLabel(ticket.status)}
        </span>
      </div>

      {ticket.description && (
        <p className="ticket-description">{ticket.description}</p>
      )}

      <div className="ticket-meta">
        {ticket.priority && (
          <span className="ticket-priority">
            <strong>Priority:</strong> {ticket.priority}
          </span>
        )}
        <span className="ticket-date">
          <strong>Created:</strong> {formatDate(ticket.createdAt)}
        </span>
      </div>

      <div className="ticket-actions">
        <Button variant="primary" size="sm" onClick={() => onEdit(ticket)}>
          Edit
        </Button>
        <Button variant="danger" size="sm" onClick={() => onDelete(ticket.id)}>
          Delete
        </Button>
      </div>
    </Card>
  );
};

export default TicketCard;
