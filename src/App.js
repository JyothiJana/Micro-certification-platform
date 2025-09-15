import React, { useState } from 'react';
import UserForm from './components/UserForm';
import Quiz from './components/Quiz';


const App = () => {
  const [user, setUser] = useState(null); // {id, name, email}

  if (!user) return <UserForm onSubmit={setUser} />;

  return <Quiz user={user} />;
};

export default App;
