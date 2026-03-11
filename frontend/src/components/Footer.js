import React from 'react';

const Footer = () => {
  return (
    <footer className="bg-dark text-light py-4 mt-auto">
      <div className="container">
        <div className="row align-items-center">
          <div className="col-md-6 text-center text-md-start">
            <span className="fw-bold">Blog Personnel ISI</span>
            <p className="small mb-0 text-secondary">© 2026 - El Hadji Yoro Amadou Tall - Projet M1 DSIA</p>
          </div>
          <div className="col-md-6 text-center text-md-end">
            <a href="#" className="text-secondary me-3 text-decoration-none small">Confidentialité</a>
            <a href="#" className="text-secondary text-decoration-none small">Support</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;