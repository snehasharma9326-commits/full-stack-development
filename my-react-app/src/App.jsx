
import { useState } from 'react';
import { Routes, Route } from 'react-router-dom';

import Navbar from './components/Navbar';
import Card from './components/Card';
import Home from './Pages/Home';
import About from './Pages/About';

const App = () => {

  const [employees] = useState([
    {
      id: 1,
      employeeId: "EMP001",
      name: "Rahul Sharma",
      phone: "9876543210",
      email: "rahul.sharma@gmail.com",
      department: "IT",
      designation: "Software Developer",
      image: "https://img.magnific.com/free-photo/indian-businessman-with-his-white-car_496169-2889.jpg"
    },
    {
      id: 2,
      employeeId: "EMP002",
      name: "Priya Patel",
      phone: "9876543211",
      email: "priya.patel@gmail.com",
      department: "HR",
      designation: "HR Manager",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSKmTblHl2C4ditJmOXH-t0RilJHxCiQVlkdNd_2tbTMA&s=10"
    },
    {
      id: 3,
      employeeId: "EMP003",
      name: "Amit Verma",
      phone: "9876543212",
      email: "amit.verma@gmail.com",
      department: "Finance",
      designation: "Accountant",
      image: "https://p16-seeyou-useast8.capcutcdn-us.com/tos-useast8-i-2zwwjm3azk-tx2/5f1018f06cb24aefa2af2d8fcdda8e72~tplv-2zwwjm3azk-compress:q75.image"
    },
    {
      id: 4,
      employeeId: "EMP004",
      name: "Neha Singh",
      phone: "9876543213",
      email: "neha.singh@gmail.com",
      department: "Marketing",
      designation: "Marketing Executive",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTvQMqkjsWxDJnFoiejbjabE8aS1GLl-FISCNnsWYf4kA&s=10"
    },
    {
      id: 5,
      employeeId: "EMP005",
      name: "Rohan Gupta",
      phone: "9876543214",
      email: "rohan.gupta@gmail.com",
      department: "IT",
      designation: "Frontend Developer",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRfAdIbXPCE1T0ssO2Q3ou85To7HwUmVdOQAH0ekfnYcg&s=10"
    },
    {
      id: 6,
      employeeId: "EMP006",
      name: "Sneha Joshi",
      phone: "9876543215",
      email: "sneha.joshi@gmail.com",
      department: "HR",
      designation: "HR Executive",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ11texLwRm3QGSps_niynWWHhc3skYwwYlqWGqqt2bTQ&s=10"
    },
    {
      id: 7,
      employeeId: "EMP007",
      name: "Vikram Yadav",
      phone: "9876543216",
      email: "vikram.yadav@gmail.com",
      department: "IT",
      designation: "Backend Developer",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS5Q_5YkDcApf9OOpXMLAl3fcAwtXWXiwBN2UVyF5tHdw&s=10"
    },
    {
      id: 8,
      employeeId: "EMP008",
      name: "Anjali Mehta",
      phone: "9876543217",
      email: "anjali.mehta@gmail.com",
      department: "Design",
      designation: "UI Designer",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRzYVZTB0gCUWs5TqF3VPqDjXXNozl_SKvYd2kGd8YGxg&s=10"
    },
    {
      id: 9,
      employeeId: "EMP009",
      name: "Karan Malhotra",
      phone: "9876543218",
      email: "karan.malhotra@gmail.com",
      department: "IT",
      designation: "Data Analyst",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSZhDlGCMWRQkFo3e-H-faf_KOOkpHPbUg15ptKjMjuPw&s=10"
    },
    {
      id: 10,
      employeeId: "EMP010",
      name: "Pooja Deshmukh",
      phone: "9876543219",
      email: "pooja.deshmukh@gmail.com",
      department: "Finance",
      designation: "Financial Analyst",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRXfnAv8hwtnDhnjhztzbbqK_MLo5WFG24zmsQC1_Le4Q&s=10"
    },
    {
      id: 11,
      employeeId: "EMP011",
      name: "Arjun Nair",
      phone: "9876543220",
      email: "arjun.nair@gmail.com",
      department: "IT",
      designation: "Java Developer",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSPT-ahvH19DHjae1pF-gGHiy1HeXH7gE82A9npRo-NWQ&s=10"
    },
    {
      id: 12,
      employeeId: "EMP012",
      name: "Kavita Sharma",
      phone: "9876543221",
      email: "kavita.sharma@gmail.com",
      department: "HR",
      designation: "HR Specialist",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTdI1anFjPZQ9R0Lie20u-oCPBQKUn0NuhXqBUZdzCglw&s=10"
    },
    {
      id: 13,
      employeeId: "EMP013",
      name: "Saurabh Jain",
      phone: "9876543222",
      email: "saurabh.jain@gmail.com",
      department: "Marketing",
      designation: "SEO Executive",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSYetjHtAH15dznp42O0ZFaSxJeRQyt_Jpt5N-KISRbMg&s=10"
    },
    {
      id: 14,
      employeeId: "EMP014",
      name: "Meera Kapoor",
      phone: "9876543223",
      email: "meera.kapoor@gmail.com",
      department: "Design",
      designation: "Graphic Designer",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRhDS8FHe8RPTgL1P3jj0wddkFdV_8WxCuDT5jJIAdbpg&s=10"
    },
    {
      id: 15,
      employeeId: "EMP015",
      name: "Aditya Kulkarni",
      phone: "9876543224",
      email: "aditya.kulkarni@gmail.com",
      department: "IT",
      designation: "Python Developer",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQW5nH7Vn95faPpwr9NdhyDXwT5OGi5kxGJEIerjlWCnw&s=10"
    },
    {
      id: 16,
      employeeId: "EMP016",
      name: "Ritika Mishra",
      phone: "9876543225",
      email: "ritika.mishra@gmail.com",
      department: "Finance",
      designation: "Account Executive",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSnzb_rjSPvc-GUtIMMvSQDsM0IAW42q7fv5l_GsJTzBA&s=10"
    },
    {
      id: 17,
      employeeId: "EMP017",
      name: "Harsh Agarwal",
      phone: "9876543226",
      email: "harsh.agarwal@gmail.com",
      department: "IT",
      designation: "Full Stack Developer",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT05UW4-G2xrsrGstx8h1Z5ZvZXPAIXA70W3eukAB9R2Q&s=10"
    },
    {
      id: 18,
      employeeId: "EMP018",
      name: "Simran Kaur",
      phone: "9876543227",
      email: "simran.kaur@gmail.com",
      department: "Marketing",
      designation: "Content Manager",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS-g0W-ZOTs0x4CiLEUmwnjxLTNB69p41A94-BRgFfDag&s=10"
    },
    {
      id: 19,
      employeeId: "EMP019",
      name: "Yash Patil",
      phone: "9876543228",
      email: "yash.patil@gmail.com",
      department: "IT",
      designation: "Data Scientist",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSK1BCSjDLC4nC45rQORBu5crWdsy0oNuVn0hQ-8cntnbH4C6ml2qF5nFGG&s=10"
    },
    {
      id: 20,
      employeeId: "EMP020",
      name: "Nisha Reddy",
      phone: "9876543229",
      email: "nisha.reddy@gmail.com",
      department: "HR",
      designation: "Recruiter",
      image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSuFEyMYg9GJbno8n44avdh7uu_bSl36bvsPDc55OmjHg&s=10"
    }
  ]);

  return (
    <div className="app">
      <Navbar />

      <Routes>
        <Route
          path="/"
          element={<Home employees={employees} />}
        />

        <Route
          path="/about"
          element={<About />}
        />

        <Route
          path="/card"
          element={<Card employees={employees} />}
        />
      </Routes>
    </div>
  );
};

export default App;
