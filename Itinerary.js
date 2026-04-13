import React from 'react';

const Itinerary = ({ items }) => {
  return (
    <div>
      <h3>Itinerary</h3>
      <ul>
        {items && items.length > 0 ? (
          items.map((item, index) => <li key={index}>{item}</li>)
        ) : (
          <li>No itinerary items yet</li>
        )}
      </ul>
    </div>
  );
};

export default Itinerary;
