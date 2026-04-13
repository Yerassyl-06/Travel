import React from 'react';

const MapView = ({ location }) => {
  return (
    <div>
      <h3>Map View</h3>
      <p>Map placeholder for: {location || 'No destination selected'}</p>
    </div>
  );
};

export default MapView;
