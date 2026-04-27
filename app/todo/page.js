"use client"

import React from 'react'
import styled from 'styled-components';
import { useState, useEffect, useMemo } from 'react';
import TopNavbar from '../Navbar'
import SideNavbar from '../SideNavbar'
import Todolist from '../Todolist';

const App = () => {
  const [task, setTask] = useState("");
  const [todos, setTodos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://jsonplaceholder.typicode.com/todos?_limit=10')
      .then(res => res.json())
      .then(data => {
        setTodos(data.map(item => item.title));
        setLoading(false);
      })
      .catch(err => {
        console.error('Error fetching todos:', err);
        setLoading(false);
      });
  }, []);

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

  const filteredTodos = useMemo(() => {
    const query = task.trim().toLowerCase();
    if (!query) return todos;
    return todos.filter(todo => todo.toLowerCase().includes(query));
  }, [task, todos]);

  if (loading) {
    return (
      <Main>
        <TopNavbar />
        <SideNavbar />
        <Maincontainer>
          <div className="text-center">Loading todos...</div>
        </Maincontainer>
      </Main>
    );
  }

  return (
    <Main>
      <TopNavbar />
      <SideNavbar />
      <Maincontainer>
        <div><h1 className='font-bold '>TO DO Application</h1></div>
        <Form onSubmit={handleSubmit}>
          <Input
            type="text"
            placeholder='Search tasks or type to add a new one'
            value={task}
            onChange={sethandleChange}
          />
          <Button type='submit' disabled={!task.trim()}>Add Task</Button>
        </Form>
        <Todolist todos={filteredTodos} deletehandler={deletehandler} /> 
      </Maincontainer>
    </Main>
  )
}

const Main = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  padding: 20px;
  padding-top: 80px;
  padding-bottom: 80px;
`;

const Maincontainer = styled.div`
  margin-top: 20px;
  margin-left: 0;
  width: 100%;
  max-width: 400px;
  padding: 0 15px;

  @media (min-width: 768px) {
    margin-left: 220px;
    padding: 0;
  }
`;


const Form = styled.form`
  display: flex;
  gap: 10px;
  align-items: center;
  flex-wrap: wrap;

  @media (max-width: 640px) {
    flex-direction: column;
    align-items: stretch;
  }
`;

const Input = styled.input`
  flex: 1;
  padding: 10px;
  border: 1px solid #ccc;
  border-radius: 4px;
  min-width: 0;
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

export default App
