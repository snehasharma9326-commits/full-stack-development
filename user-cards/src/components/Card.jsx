// import React from "react";

// const Card = ({ users, toggleFriends }) => {
//   console.log(users);

//   return (
//     <>
//       { users?.map((user, index) => {
//        return <div className="card h-80 w-70 border bg-gray-200 p-3.5 rounded-2xl">
//           <div className="top h-[70%] w-full border">
//             <img
//               className="h-full object-cover w-full  "
//               src={user.image}
//               alt=""
//             />
//           </div>
//           <div className="bottom">
//             <h1 className="text-xl font-bold">{user.name}</h1>
//             <h1> mutualFriends {user.mutualFriends}</h1>
//             <button 
//             onClick={()=>{
//               toggleFriends(user.id)
//             }}
//             className={`w-full  rounded py-2 font-bold  ${user.isFriend? "bg-red-300" : "bg-blue-400"}`}>
//              {user.isFriend? "Unfollow"  : "Follow"  }
//             </button>
//           </div>
//         </div>;
//       })}
//     </>
//   );
// };

// export default Card;
// import React from "react";

// const Card = ({ users , toggleFriends}) => {
//   console.log(users);

//   return (
//     <>
//       { users?.map((user, index) => {
//        return <div className="card h-80 w-70 border bg-gray-200 p-3.5 rounded-2xl">
//           <div className="top h-[70%] w-full border">
//             <img
//               className="h-full object-cover w-full  "
//               src={user.image}
//               alt=""
//             />
//           </div>
//           <div className="bottom">
//             <h1 className="text-xl font-bold">{user.name}</h1>
//             <h1> mutualFriends {user.mutualFriends}</h1>
//             <button
//             onClick={()=>{
//                 toggleFriends(user.id)
//             }}
//             className={`w-full  rounded py-2 font-bold cursor-pointer  ${user.isFriend? "bg-red-300" : "bg-blue-400"}`}>
//              {user.isFriend? "Unfollow"  : "Follow"  }
//             </button>
//           </div>
//         </div>;
//       })}
//     </>
//   );
// };

// export default Card;
import React from "react";
const Card = ({ users, toggleFriends }) => {

  return (
    <>
      {users.map((user) => (
        <div key={user.id}>
          <img src={user.image} alt={user.name}/>
          <h2>{user.name}</h2>
          <p>{user.mutualFriends} Mutual Friends</p>

          <button
  onClick={() => toggleFriends(user.id)}
  className={`w-full rounded py-2 font-bold cursor-pointer ${
    user.isFriend ? "bg-red-400" : "bg-blue-400"
  }`}
>
  {user.isFriend ? "Unfollow" : "Follow"}
</button>
        </div>
      ))}
    </>
  );
};

export default Card;