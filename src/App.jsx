import React from "react";
import PersonalBio from "./Day1/miniproject1/PersonalBio";
import Greeting from "./Day1/miniproject2/greeting";
import ProfileCard from "./projects/Day2/Miniproject1/ProfileCard";
import TemperatureDisplay from "./projects/Day2/miniproject2/TemperatureDisplay";
import WelcomeMessage from "./projects/Day3/miniproject1/WelcomeMessage";
import ClickCounter from "./projects/Day3/miniproject2/ClickCounter";
import ProfileCardproject from "./projects/Day4/miniproject1/ProfileCardproject";
import TaskList from "./projects/Day4/miniproject2/TaskList";
import StudentList from "./projects/Day5/miniproject1/StudentList";
import TaskManager from "./projects/Day5/miniproject2/TaskManager";




function App() {
  const tasks = ["Complete React project", "Read about hooks", "Practice coding"];
  const students = [
    { name: "Alice", marks: 72 },
    { name: "Bob", marks: 45 },
    { name: "Charlie", marks: 88 },
    { name: "Diana", marks: 39 },
    { name: "Ethan", marks: 95 }
  ];
   const taskslist = [
    { name: "Finish React homework", completed: false },
    { name: "Read about Redux", completed: true },
    { name: "Practice JavaScript", completed: false }
  ];

  return (
    <div>
      <h1 style={{ textAlign: "center" }}>Day 1 Mini Projects</h1>

      {/* Mini Project 1 */}
      <h2>Mini Project 1: Personal Bio</h2>
      <PersonalBio
        name="Devaki Mathivarma"
        age={24}
        bio="A passionate Python full-stack developer who loves building web apps with Django and React."
      />

      {/* Mini Project 2 */}
      <h2>Mini Project 2: Greeting App</h2>
      <Greeting name="Devaki" />
      <Greeting name="Mathivarma" />

      {/* {day2 miniproject1} */}
       <h1>Day 2 – Mini Project 1</h1>
      <ProfileCard name="Devaki Mathivarma" age="25" location="Coimbatore" />
      <ProfileCard name="Arun Raj" age="28" location="Chennai" />
      <ProfileCard name="Divya Natarajan" age="23" location="Bangalore" />
       {/* {day2 miniproject2} */}
       <h1>Day 2 – Mini Project 2</h1>
      <TemperatureDisplay temperature={35} />
      <TemperatureDisplay temperature={10} />
      <TemperatureDisplay temperature={22} />
      <h1>Day 3 – Mini Project 1</h1>
      <WelcomeMessage />
      <h1>Day 3 – Mini Project 2 </h1>
      <ClickCounter />

       <h1>Day 4 – Mini Project 1</h1>

      {/* Passing props */}
      <ProfileCardproject name="Devaki" age={25} city="Chennai" />

      {/* Missing props → default values will show */}
      <ProfileCardproject />
       <h1>Day 4 – Mini Project 2</h1>
      <TaskList tasks={tasks} />
       <h1>Day 5 – Mini Project 1</h1>
      <StudentList students={students} />
       <h1>Day 5 – Mini Project 2</h1>
      <TaskManager initialTasks={taskslist} />
  
    </div>
  );
}

export default App;
