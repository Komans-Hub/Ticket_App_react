import React, { useState, useEffect } from 'react';
import Button from '../common/Button';
import { validateTicketForm } from '../../utils/validation';
import './TicketForm.css';

/**
 * Ticket form component for create/edit
 * @param {Object} props - Component props
 * @param {Object} props.ticket - Ticket data for editing (null for create)
 * @param {function} props.onSubmit - Submit handler
 * @param {function} props.onCancel - Cancel handler
 * @param {boolean} props.loading - Loading state
 */
const TicketForm = ({ ticket = null, onSubmit, onCancel, loading = false }) => {
  const [formData, setFormData] = useState({
    title: '',
    status: 'open',
    description: '',
    priority: 'medium',
  });

  const [errors, setErrors] = useState({});
  const [touched, setTouched] = useState({});

  // Populate form when editing
  useEffect(() => {
    if (ticket) {
      setFormData({
        title: ticket.title || '',
        status: ticket.status || 'open',
        description: ticket.description || '',
        priority: ticket.priority || 'medium',
      });
    }
  }, [ticket]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched((prev) => ({
      ...prev,
      [name]: true,
    }));

    // Validate on blur
    const validation = validateTicketForm(formData);
    if (!validation.isValid && validation.errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: validation.errors[name],
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    // Mark all fields as touched
    setTouched({
      title: true,
      status: true,
      description: true,
      priority: true,
    });

    // Validate form
    const validation = validateTicketForm(formData);

    if (!validation.isValid) {
      setErrors(validation.errors);
      return;
    }

    // Submit form
    onSubmit(formData);
  };

  return (
    <form className="ticket-form" onSubmit={handleSubmit} noValidate>
      <div className="form-group">
        <label htmlFor="title" className="form-label">
          Title <span className="required">*</span>
        </label>
        <input
          type="text"
          id="title"
          name="title"
          className={errors.title && touched.title ? 'error' : ''}
          value={formData.title}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Enter ticket title"
          aria-required="true"
          aria-invalid={errors.title && touched.title ? 'true' : 'false'}
          aria-describedby={errors.title ? 'title-error' : undefined}
        />
        {errors.title && touched.title && (
          <span id="title-error" className="error-message" role="alert">
            {errors.title}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="status" className="form-label">
          Status <span className="required">*</span>
        </label>
        <select
          id="status"
          name="status"
          className={errors.status && touched.status ? 'error' : ''}
          value={formData.status}
          onChange={handleChange}
          onBlur={handleBlur}
          aria-required="true"
          aria-invalid={errors.status && touched.status ? 'true' : 'false'}
        >
          <option value="open">Open</option>
          <option value="in_progress">In Progress</option>
          <option value="closed">Closed</option>
        </select>
        {errors.status && touched.status && (
          <span className="error-message" role="alert">
            {errors.status}
          </span>
        )}
      </div>

      <div className="form-group">
        <label htmlFor="priority" className="form-label">
          Priority
        </label>
        <select
          id="priority"
          name="priority"
          value={formData.priority}
          onChange={handleChange}
          onBlur={handleBlur}
        >
          <option value="low">Low</option>
          <option value="medium">Medium</option>
          <option value="high">High</option>
        </select>
      </div>

      <div className="form-group">
        <label htmlFor="description" className="form-label">
          Description
        </label>
        <textarea
          id="description"
          name="description"
          className={errors.description && touched.description ? 'error' : ''}
          value={formData.description}
          onChange={handleChange}
          onBlur={handleBlur}
          placeholder="Enter ticket description (optional)"
          rows="4"
          aria-invalid={
            errors.description && touched.description ? 'true' : 'false'
          }
          aria-describedby={errors.description ? 'description-error' : undefined}
        />
        {errors.description && touched.description && (
          <span id="description-error" className="error-message" role="alert">
            {errors.description}
          </span>
        )}
      </div>

      <div className="form-actions">
        <Button
          type="submit"
          variant="primary"
          disabled={loading}
          fullWidth={false}
        >
          {loading ? 'Saving...' : ticket ? 'Update Ticket' : 'Create Ticket'}
        </Button>
        <Button
          type="button"
          variant="secondary"
          onClick={onCancel}
          disabled={loading}
        >
          Cancel
        </Button>
      </div>
    </form>
  );
};

export default TicketForm;
