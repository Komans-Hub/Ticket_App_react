import React from 'react';
import { motion } from "motion/react"
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../../hooks/useAuth';
import Button from '../common/Button';
import Card from '../common/Card';
import './Landing.css';

const Landing = () => {
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

  React.useEffect(() => {
   
    if (isAuthenticated) {
      navigate('/dashboard');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="landing-page">
     
      <section className="hero-section">
        <div className="hero-background">
          <svg
            className="hero-wave"
            viewBox="0 0 1440 320"
            xmlns="http://www.w3.org/2000/svg"
            preserveAspectRatio="none"
          >
            <path
              fill="#0ea5e9"
              fillOpacity="0.1"
              d="M0,96L48,112C96,128,192,160,288,186.7C384,213,480,235,576,213.3C672,192,768,128,864,128C960,128,1056,192,1152,197.3C1248,203,1344,149,1392,122.7L1440,96L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            ></path>
            <path
              fill="#0ea5e9"
              fillOpacity="0.2"
              d="M0,224L48,213.3C96,203,192,181,288,181.3C384,181,480,203,576,224C672,245,768,267,864,250.7C960,235,1056,181,1152,170.7C1248,160,1344,192,1392,208L1440,224L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            ></path>
          </svg>
          <div className="circle-decor circle-decor-1"></div>
          <div className="circle-decor circle-decor-2"></div>
        </div>

        <motion.div
      initial={{ opacity: 0, y: 20}}
      whileInView={{ opacity: 1, y: 0}}
      transition={{duration: 0.5, delay: 0.7}}
      viewport={{ once: true}}
         className="container hero-content">
          <motion.h1
          initial={{ opacity: 0, y: 40}}
      whileInView={{ opacity: 1, y:0}}
      transition={{ duration: 0.6, delay: 0.8}}
      viewport={{ once: true}}
           className="hero-title">
            Manage Your Tickets
            <br />
            <span className="hero-title-accent">Effortlessly</span>
          </motion.h1>
          <motion.p
          initial={{ opacity: 0, y: 30}}
      whileInView={{ opacity: 1, y:0}}
      transition={{ duration: 0.5, delay: 1}}
      viewport={{ once: true}}
          className="hero-description">
            Empower your business with an intelligent ticket management solution designed to streamline operations and elevate customer support.
          </motion.p>
          <div className="hero-actions">
            <Link to="/auth/signup">
              <Button variant="primary" size="lg">
                Get Started
              </Button>
            </Link>
            <Link to="/auth/login">
              <Button variant="outline" size="lg">
                Login
              </Button>
            </Link>
          </div>
        </motion.div>
      </section>

      <section className="features-section">
        <div className="container">
          <h2 className="section-title text-center">
            Everything You Need to Manage Tickets Efficiently
          </h2>
          <p className="section-description text-center">
            Powerful features designed to help you work smarter, not harder.
          </p>

          <motion.div
          initial= "hidden"
    whileInView="visible"
    viewport={{ once: true}}
    transition={{ staggerChildren: 0.2}}
           className="features-grid">
            <Card
            className="feature-card" hoverable>
                <div class="feature-icon">📊</div>
              <h3 className="feature-title">Real-time Insights</h3>
              <p className="feature-description">
                Monitor key metrics and ticket activity instantly through a centralized, dynamic dashboard.
              </p>
            </Card>

            <Card className="feature-card" hoverable>
              <div class="icon-container icon-priority feature-icon">
                  <svg viewBox="0 0 24 24" fill="none">
                    <path d="M12 2L2 7v10c0 5.55 3.84 10.74 9 12 5.16-1.26 9-6.45 9-12V7l-10-5z" stroke="#F59E0B" stroke-width="2" fill="none"/>
                    <path d="M12 8v4l3 3" stroke="#F59E0B" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" opacity="0.5"/>
                    <circle cx="12" cy="12" r="2" fill="#F59E0B"/>
                  </svg>
                </div>

             <h3 class="feature-title">Intelligent Prioritization</h3>
            <p class="feature-description">
              Automatically prioritize tickets based on urgency and impact to ensure timely resolutions.
            </p>
            </Card>

            <Card className="feature-card" hoverable>
              <div class="icon-container icon-status feature-icon">
                <svg viewBox="0 0 24 24" fill="none">
                    <rect x="2" y="4" width="6" height="16" rx="1" stroke="#10B981" stroke-width="2" opacity="0.3"/>
                    <rect x="9" y="4" width="6" height="16" rx="1" stroke="#10B981" stroke-width="2" opacity="0.6"/>
                    <rect x="16" y="4" width="6" height="16" rx="1" stroke="#10B981" stroke-width="2"/>
                    <path d="M4 8h2M11 8h2M18 8h2M4 12h2M11 12h2M18 12h2" stroke="#10B981" stroke-width="1.5" stroke-linecap="round"/>
                </svg>
              </div>
              <h3 class="feature-title">Centralized Tracking</h3>
            <p class="feature-description">
              Gain full visibility into ticket lifecycles with real-time status updates and actionable progress tracking.
            </p>
            </Card>

            <Card className="feature-card" hoverable>
              <div class="icon-container icon-updates feature-icon">
                <svg viewBox="0 0 24 24" fill="none">
                  <rect x="4" y="4" width="16" height="16" rx="2" stroke="#8B5CF6" stroke-width="2" opacity="0.3"/>
                  <path d="M8 10h8M8 14h5" stroke="#8B5CF6" stroke-width="2" stroke-linecap="round"/>
                  <path d="M16 19l3-3-3-3" stroke="#8B5CF6" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>
                </svg>
              </div>
           <h3 class="feature-title">Seamless Updates</h3>
            <p class="feature-description">
              Edit, assign, and update ticket details effortlessly through a clean, intuitive interface.
            </p>
            </Card>

            <Card className="feature-card" hoverable>
              <div class="icon-container icon-search feature-icon">
                <svg viewBox="0 0 24 24" fill="none">
                  <circle cx="11" cy="11" r="7" stroke="#6366F1" stroke-width="2"/>
                  <path d="M16 16l5 5" stroke="#6366F1" stroke-width="2" stroke-linecap="round"/>
                  <path d="M11 8v6M8 11h6" stroke="#6366F1" stroke-width="2" stroke-linecap="round" opacity="0.4"/>
                  <circle cx="18" cy="6" r="2" fill="#6366F1"/>
                </svg>
              </div>

              <h3 class="feature-title">Advanced Search</h3>
            <p class="feature-description">
              Locate tickets instantly using intelligent filters and contextual search suggestions.
            </p>
            </Card>

            <Card className="feature-card" hoverable>
              <div class="feature-icon">📱</div>
            <h3 class="feature-title">Fully Responsive Access</h3>
            <p class="feature-description">
              Stay connected anywhere — optimized for desktop, tablet, and mobile experiences.
            </p>
            </Card>
          </motion.div>
        </div>
      </section>

      <section className="cta-section">
        <div className="container">
          <Card className="cta-card">
            <h2 className="cta-title">Ready to Get Started?</h2>
            <p className="cta-description">
              Join thousands of teams already using TicketApp to streamline
              their workflow.
            </p>
            <Link to="/auth/signup">
              <Button variant="primary" size="lg">
                Create Your Account
              </Button>
            </Link>
          </Card>
        </div>
      </section>
    </div>
  );
};

export default Landing;