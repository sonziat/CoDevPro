import React, { useState } from 'react';
import { HashRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/Layout';
import { Dashboard } from './components/Dashboard';
import { Marketplace } from './components/Marketplace';
import { Workspace } from './components/Workspace';
import { User, UserRole } from './types';

// Mock User Data
const MOCK_USER: User = {
  id: 'u1',
  name: 'Thomas Dev',
  role: 'JUNIOR',
  avatar: 'https://picsum.photos/200/200',
  level: 4,
  xp: 3450,
  badges: ['React Basics', 'Git Warrior']
};

const EXPERT_USER: User = {
  ...MOCK_USER,
  name: 'Sarah Lead',
  role: 'EXPERT',
  level: 12,
  xp: 15400,
  avatar: 'https://picsum.photos/201/201'
};

const App: React.FC = () => {
  const [currentUser, setCurrentUser] = useState<User>(MOCK_USER);

  const toggleRole = () => {
    setCurrentUser(prev => prev.role === 'JUNIOR' ? EXPERT_USER : MOCK_USER);
  };

  return (
    <Router>
      <Layout user={currentUser} onSwitchRole={toggleRole}>
        <Routes>
          <Route path="/" element={<Dashboard user={currentUser} />} />
          <Route path="/marketplace" element={<Marketplace />} />
          <Route path="/workspace" element={<Workspace role={currentUser.role} />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </Layout>
    </Router>
  );
};

export default App;
