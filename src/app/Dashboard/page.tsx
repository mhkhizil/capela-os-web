"use client";

import { useSession } from "next-auth/react";
import React from "react";

const Dashboard = () => {
  const userData = useSession();
  
  console.log(userData?.data?.user);
  return <div>This is Dashboard</div>;
};

export default Dashboard;
