// import React from 'react'

// const About = () => {
//   return (
//     <div>
//       <h1>Home</h1>
//     </div>
//   )
// }

// export default About

import Card from '../components/Card';

const Home = ({ users, toggleFriends }) => {
  return (
    <div className="flex flex-wrap gap-4 p-5">
      <Card users={users} toggleFriends={toggleFriends}/>
    </div>
  );
};

export default Home;
