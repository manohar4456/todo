import React from 'react'
import styled from 'styled-components';

const Todolist = ({ todos ,deletehandler}) => {
  return (
    <div>
      {todos.map((todo, index) => (
        <TodoItem key={index}>
          <span>{todo}</span>
          <Button onClick={() => deletehandler(index)}>Delete</Button>
        </TodoItem>
      ))}
    </div>
  )
}
const Button = styled.button`
  padding: 5px 10px;
  background-color: #007bff;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
      transition: background-color 0.3s ease;


  &:hover {
    background-color: #0056b3;
    transition: background-color 0.3s ease;
  }
`;

const TodoItem = styled.div`
  margin-top: 10px;
  padding: 10px;
  background-color: #f1f1f1;
  border-radius: 4px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  font-weight: bold;
`;


export default Todolist
