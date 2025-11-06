import React, { useState } from 'react';
import logo from './logo.svg';
import './App.css';
import { useQuery } from '@tanstack/react-query';
// import { getManufactureListVehicle } from './api/tecDocApi';

import { Layout, Menu, Typography } from 'antd';
import { CarOutlined } from '@ant-design/icons';

import { BrowserRouter as Router, Routes, Route, Link } from 'react-router-dom';
import VehicleList from './pages/VehicleList';
import VehicleDetail from './pages/VehicleDetail';

function App() {
  const [typeIdOne, setTypeId1] = useState('1');
  // const { data, isLoading, isError } = useQuery({
  //   queryKey: ['manufactureListVehicle'],
  //   queryFn: getManufactureListVehicle,
  // });

  // const {
  //   data: typeId,
  //   isLoading: typeIdLoading,
  //   isError: typeIdError,
  // } = useQuery({
  //   queryKey: ['manufactureListVehicleTypeId', typeIdOne],
  //   queryFn: () => getManufactureListVehicleTypeId(typeIdOne),
  //   enabled: !!typeIdOne,
  // });

  // console.log(data);
  // console.log(typeId);
  // if (isLoading) return <p>Loading...</p>;
  // if (isError) return <p>Error loading data 😢</p>;

  return (
    <Routes>
      <Route path="/" element={<VehicleList />} />
      <Route path="/vehicleDetail/:id" element={<VehicleDetail />} />
    </Routes>
    //   <div className="App">
    //     <header className="App-header">
    //       <img src={logo} className="App-logo" alt="logo" />
    //       <p>
    //         Edit <code>src/App.tsx</code> and save to reload.1
    //       </p>
    //       <a
    //         className="App-link"
    //         href="https://reactjs.org"
    //         target="_blank"
    //         rel="noopener noreferrer"
    //       >
    //         Learn React
    //       </a>
    //     </header>
    //   </div>
  );
}

export default App;
