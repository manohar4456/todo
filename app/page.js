"use client"

import React from 'react'
import styled from 'styled-components';
import { useState } from 'react';
import TopNavbar from './Navbar'
import SideNavbar from './SideNavbar'
import Todolist from './Todolist';
const App = () => {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]); 
  const sethandleChange = (e) => {
    setTask(e.target.value);
  }
  const handleSubmit = (e) => { 
    e.preventDefault();
    const trimmedTask = task.trim();
    if (!trimmedTask) {
      return;
    }

    const newTodo = [...todos, trimmedTask];
    setTodos(newTodo);
    setTask("");
  }
  const deletehandler = (indexvalue) => {
    const newTodos = todos.filter((todo, index) => index !== indexvalue);
    setTodos(newTodos);
  }

  return (
    <Main>
      <TopNavbar />
      <SideNavbar />
      
      
      <Maincontainer>
        <div><h1 className='font-bold '>TO DO Application</h1></div>
        <Form onSubmit={handleSubmit}>
          <Input type="text" placeholder='Enter your task' value ={task} onChange={sethandleChange} />
          <Button type='submit' disabled={!task.trim()}>Add Task</Button>
        </Form>
        <Todolist todos={todos} deletehandler={deletehandler} /> 
      </Maincontainer>
     
      
    </Main>
  )
}

const page = () => {
  return <App />
}
const Main = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;

`;

const Maincontainer = styled.div`
  margin-top: 50px;
  margin-left: 200px;
  width: 100%;
  max-width: 400px;
  position: fixed;
  
`;

const Form = styled.form`
  display: flex;
  gap: 10px; 
  align-items: center;

`;

const Input = styled.input`
  flex: 1;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
`;

 export const Button = styled.button`
  padding: 10px 20px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;

  &:hover {
    background-color: #0056b3;
  }
`;

export default page
