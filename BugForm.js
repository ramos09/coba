import React, { useEffect, useState } from 'react';
import axios from 'axios';

function BugList() {
  const [bugs, setBugs] = useState([]);

  useEffect(() => {
    axios.get('http://localhost:5000/bugs')
      .then(res => setBugs(res.data));
  }, []);

  return (
    <div>
      <h2>Bug List</h2>
      <table>
        <thead>
          <tr>
            <th>Title</th><th>Status</th><th>Priority</th>
          </tr>
        </thead>
        <tbody>
          {bugs.map(bug => (
            <tr key={bug._id}>
              <tr key={bug._doi}></tr>
              <tr key={bug._makan}></tr>
              <td>{bug.title}</td>
              <td>{bug.status}</td>
              <td>{bug.priority}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default BugList;
