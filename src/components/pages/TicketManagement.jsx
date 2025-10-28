import React, { useState, useContext } from 'react';
import { TicketContext } from '../../context/TicketContext';
import { useToast } from '../../hooks/useToast';
import TicketList from '../tickets/TicketList';
import TicketForm from '../tickets/TicketForm';
import Modal from '../common/Modal';
import Button from '../common/Button';
import { ToastContainer } from '../common/Toast';
import './TicketManagement.css';

/**
 * Ticket Management page component
 */
const TicketManagement = () => {
  const { tickets, createTicket, updateTicket, deleteTicket, loading } =
    useContext(TicketContext);
  const { toasts, showToast, removeToast } = useToast();

  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [selectedTicket, setSelectedTicket] = useState(null);
  const [ticketToDelete, setTicketToDelete] = useState(null);
  const [formLoading, setFormLoading] = useState(false);

  // Open create form
  const handleCreate = () => {
    setSelectedTicket(null);
    setIsFormOpen(true);
  };

  // Open edit form
  const handleEdit = (ticket) => {
    setSelectedTicket(ticket);
    setIsFormOpen(true);
  };

  // Handle form submission (create or update)
  const handleFormSubmit = async (formData) => {
    setFormLoading(true);

    try {
      if (selectedTicket) {
        // Update existing ticket
        await updateTicket(selectedTicket.id, formData);
        showToast('Ticket updated successfully!', 'success');
      } else {
        // Create new ticket
        await createTicket(formData);
        showToast('Ticket created successfully!', 'success');
      }
      setIsFormOpen(false);
      setSelectedTicket(null);
    } catch (error) {
      showToast(
        error.message || 'Failed to save ticket. Please try again.',
        'error'
      );
    } finally {
      setFormLoading(false);
    }
  };

  // Handle form cancel
  const handleFormCancel = () => {
    setIsFormOpen(false);
    setSelectedTicket(null);
  };

  // Open delete confirmation
  const handleDeleteRequest = (ticketId) => {
    setTicketToDelete(ticketId);
    setIsDeleteModalOpen(true);
  };

  // Confirm delete
  const handleDeleteConfirm = async () => {
    if (!ticketToDelete) return;

    try {
      await deleteTicket(ticketToDelete);
      showToast('Ticket deleted successfully!', 'success');
      setIsDeleteModalOpen(false);
      setTicketToDelete(null);
    } catch (error) {
      showToast(
        error.message || 'Failed to delete ticket. Please try again.',
        'error'
      );
    }
  };

  // Cancel delete
  const handleDeleteCancel = () => {
    setIsDeleteModalOpen(false);
    setTicketToDelete(null);
  };

  if (loading) {
    return (
      <div className="container">
        <div className="tickets-loading">
          <p>Loading tickets...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="tickets-page">
      <ToastContainer toasts={toasts} onRemove={removeToast} />

      <div className="container">
        {/* Page Header */}
        <div className="tickets-header">
          <div>
            <h1 className="tickets-title">Ticket Management</h1>
            <p className="tickets-subtitle">
              Create, edit, and manage your tickets
            </p>
          </div>
          <Button variant="primary" size="lg" onClick={handleCreate}>
            + Create Ticket
          </Button>
        </div>

        {/* Tickets List */}
        <TicketList
          tickets={tickets}
          onEdit={handleEdit}
          onDelete={handleDeleteRequest}
        />

        {/* Create/Edit Modal */}
        <Modal
          isOpen={isFormOpen}
          onClose={handleFormCancel}
          title={selectedTicket ? 'Edit Ticket' : 'Create New Ticket'}
          size="md"
        >
          <TicketForm
            ticket={selectedTicket}
            onSubmit={handleFormSubmit}
            onCancel={handleFormCancel}
            loading={formLoading}
          />
        </Modal>

        {/* Delete Confirmation Modal */}
        <Modal
          isOpen={isDeleteModalOpen}
          onClose={handleDeleteCancel}
          title="Delete Ticket"
          size="sm"
          footer={
            <>
              <Button variant="secondary" onClick={handleDeleteCancel}>
                Cancel
              </Button>
              <Button variant="danger" onClick={handleDeleteConfirm}>
                Delete
              </Button>
            </>
          }
        >
          <p>
            Are you sure you want to delete this ticket? This action cannot be
            undone.
          </p>
        </Modal>
      </div>
    </div>
  );
};

export default TicketManagement;
