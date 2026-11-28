import React from 'react';
import ContactIcons from './ContactIcons';

export default function Footer() {
  const year = new Date().getFullYear(); // evaluated at build time
  return (
    <footer id="footer">
      <ContactIcons/>
      <p className="copyright">&copy; Artmmmporium {year}</p>
    </footer>
  );
}
