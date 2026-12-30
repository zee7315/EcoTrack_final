import React from 'react';

const Footer = (props) => {
  return (
    <footer>
      <p>&copy; 2026 EcoTrack | Designed by {props.designer}</p>
    </footer>
  );
};

export default Footer;