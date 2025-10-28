import React, { useContext } from 'react';
import { Link } from 'react-router-dom';
import { TicketContext } from '../../context/TicketContext';
import Card from '../common/Card';
import Button from '../common/Button';
import './Dashboard.css';

const Dashboard = () => {
  const { getStats, loading } = useContext(TicketContext);
  const stats = getStats();

  if (loading) {
    return (
      <div className="container">
        <div className="dashboard-loading">
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      <div className="container">
        <div className="dashboard-header">
          <div>
            <h1 className="dashboard-title">Dashboard Overview</h1>
            <p className="dashboard-subtitle">
              Monitor your support operations and ticket performance metrics
            </p>
          </div>
          <Link to="/tickets">
            <Button variant="primary" size="lg">
              Manage Tickets
            </Button>
          </Link>
        </div>

        
        <div className="stats-grid">
          <Card className="stat-card stat-card-total" hoverable>
             <div class="stat-header">
                <div class="stat-icon blue">
                      <svg viewBox="0 0 24 24" fill="none">
                            <rect x="3" y="3" width="18" height="18" rx="2" stroke="#2563EB" stroke-width="2"/>
                            <path d="M3 9h18M9 3v18" stroke="#2563EB" stroke-width="2" opacity="0.3"/>
                            <line x1="7" y1="13" x2="7" y2="17" stroke="#2563EB" stroke-width="2" stroke-linecap="round"/>
                            <line x1="12" y1="11" x2="12" y2="17" stroke="#2563EB" stroke-width="2" stroke-linecap="round"/>
                            <line x1="17" y1="14" x2="17" y2="17" stroke="#2563EB" stroke-width="2" stroke-linecap="round"/>
                      </svg>
                </div>
              </div>
            <div className="stat-content">
              <p className="stat-label">Total Tickets</p>
              <p className="stat-value">{stats.total}</p>
            </div>
          </Card>

          <Card className="stat-card stat-card-open" hoverable>
            <div class="stat-header">
              <div class="stat-icon green">
                <svg viewBox="0 0 24 24" fill="none">
                            <circle cx="12" cy="12" r="9" stroke="#10B981" stroke-width="2"/>
                            <path d="M12 6v6l4 2" stroke="#10B981" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.5"/>
                            <circle cx="12" cy="12" r="2" fill="#10B981"/>
                </svg>
              </div>
            </div>

            <div className="stat-content">
              <p className="stat-label">Open Tickets</p>
              <p className="stat-value">{stats.open}</p>
            </div>
          </Card>

          <Card className="stat-card stat-card-progress" hoverable>
            <div class="stat-header">
              <div class="stat-icon yellow">
                        <svg viewBox="0 0 24 24" fill="none">
                            <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" stroke="#F59E0B" stroke-width="2" fill="none"/>
                            <circle cx="12" cy="12" r="3" stroke="#F59E0B" stroke-width="2" opacity="0.5"/>
                            <circle cx="12" cy="12" r="1.5" fill="#F59E0B"/>
                        </svg>
                </div>
            </div>
            <div className="stat-content">
              <p className="stat-label">In Progress</p>
              <p className="stat-value">{stats.inProgress}</p>
            </div>
          </Card>

          <Card className="stat-card stat-card-closed" hoverable>
            <div class="stat-header">
              <div class="stat-icon gray">
                        <svg viewBox="0 0 24 24" fill="none">
                            <path d="M9 11l3 3L22 4" stroke="#6B7280" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                            <path d="M21 12v7a2 2 0 01-2 2H5a2 2 0 01-2-2V5a2 2 0 012-2h11" stroke="#6B7280" stroke-width="2" stroke-linecap="round" opacity="0.5"/>
                        </svg>
                </div>
              </div>

            <div className="stat-content"><p className="stat-label">Resolved Tickets</p>
              <p className="stat-value">{stats.closed}</p>
            </div>
          </Card>
        </div>
     
    <div className="dashboard-actions">
      <Card>
        <h2 className="actions-title">Quick Actions</h2>
        <div className="actions-grid">

          <Link to="/tickets" className="action-button">
            <div class="action-icon create">
              <svg viewBox="0 0 24 24" fill="none">
                        <rect x="4" y="4" width="16" height="16" rx="2" stroke="#8B5CF6" stroke-width="2" opacity="0.3"/>
                        <path d="M12 8v8M8 12h8" stroke="#8B5CF6" stroke-width="2" stroke-linecap="round"/>
                        <path d="M8 10h8M8 14h5" stroke="#8B5CF6" stroke-width="1.5" stroke-linecap="round" opacity="0.4"/>
              </svg>
            </div>
                            <h3 class="action-title action-label">Create New Ticket</h3>
            <p class="action-description">Initialize a new support request with automated routing</p>
          </Link>

          <Link to="/tickets" className="action-button">
            <div class="action-icon view">
                    <svg viewBox="0 0 24 24" fill="none">
                        <rect x="3" y="5" width="18" height="14" rx="2" stroke="#2563EB" stroke-width="2"/>
                        <path d="M3 9h18" stroke="#2563EB" stroke-width="2"/>
                        <circle cx="7" cy="7" r="0.5" fill="#2563EB"/>
                        <circle cx="9" cy="7" r="0.5" fill="#2563EB"/>
                        <circle cx="11" cy="7" r="0.5" fill="#2563EB"/>
                        <line x1="6" y1="13" x2="18" y2="13" stroke="#2563EB" stroke-width="1.5" stroke-linecap="round" opacity="0.4"/>
                        <line x1="6" y1="16" x2="14" y2="16" stroke="#2563EB" stroke-width="1.5" stroke-linecap="round" opacity="0.4"/>
                    </svg>
                </div>
                <h3 class="action-title action-label">View All Tickets</h3>
                <p class="action-description">Access comprehensive ticket list with filtering options</p>
          </Link>

          <Link to="/tickets" className="action-button">
            <div class="action-icon search">
                    <svg viewBox="0 0 24 24" fill="none">
                        <circle cx="11" cy="11" r="7" stroke="#6366F1" stroke-width="2"/>
                        <path d="M16 16l5 5" stroke="#6366F1" stroke-width="2" stroke-linecap="round"/>
                        <circle cx="11" cy="11" r="3" stroke="#6366F1" stroke-width="1.5" opacity="0.4"/>
                        <path d="M11 8v6M8 11h6" stroke="#6366F1" stroke-width="1.5" stroke-linecap="round" opacity="0.3"/>
                    </svg>
            </div>
                <h3 class="action-title action-label">Search Tickets</h3>
                <p class="action-description">Query tickets using advanced search parameters</p>
          </Link>
        </div>
      </Card>
    </div>
  </div>
</div>
);
};
export default Dashboard
