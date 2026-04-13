import React, { useState } from 'react';
import TravelForm from '../components/TravelForm';
import MapView from '../components/MapView';
import Itinerary from '../components/Itinerary';

const Planner = () => {
  const [destination, setDestination] = useState('');
  const [itinerary, setItinerary] = useState([]);

  const handleSubmit = (event) => {
    event.preventDefault();
    const destinationValue = event.target.destination.value;
    const datesValue = event.target.dates.value;
    setDestination(destinationValue);
    setItinerary([
      `Arrive at ${destinationValue}`,
      `Explore landmarks during ${datesValue}`,
      `Enjoy local cuisine at ${destinationValue}`,
    ]);
  };

  return (
    <section>
      <h1>Planner</h1>
      <TravelForm onSubmit={handleSubmit} />
      <MapView location={destination} />
      <Itinerary items={itinerary} />
    </section>
  );
};

export default Planner;
