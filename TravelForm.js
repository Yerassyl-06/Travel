import React from 'react';

const TravelForm = ({ onSubmit }) => {
  return (
    <form onSubmit={onSubmit}>
      <div>
        <label htmlFor="destination">Destination</label>
        <input id="destination" name="destination" type="text" placeholder="Where do you want to go?" />
      </div>
      <div>
        <label htmlFor="dates">Dates</label>
        <input id="dates" name="dates" type="text" placeholder="e.g. Jun 1 - Jun 7" />
      </div>
      <button type="submit">Create plan</button>
    </form>
  );
};

export default TravelForm;
