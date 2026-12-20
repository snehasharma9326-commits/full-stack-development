
import React from 'react';
import Card from '../components/Card';

const Home = ({ employees }) => {
  return (
    <div>
      <Card employees={employees} />
    </div>
  );
};

export default Home;
