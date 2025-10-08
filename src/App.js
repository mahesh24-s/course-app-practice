import React, { useState,useEffect } from "react";
import Navbar from "./components/Navbar";
import Filter from "./components/Filter";
import Cards from "./components/Cards";
import { apiUrl,filterData } from "./data";
import { toast } from "react-toastify";
import Spinner from "./components/Spinner";

const App = () => {

  const [courses, setCourses] = useState([]);
  const [loading,setLoading] = useState(true);
  const [category, setCategory] = useState(filterData[0].title);

  const fetchData = async () => {
    setLoading(true);
    try{
      const res=await fetch(apiUrl);
      const output=await res.json();
      setCourses(output.data);
      // console.log(output);
    }

    catch{
      toast.error("something went wrong.");
    }
    setLoading(false);
  }

  useEffect(()=>{
    fetchData();
  },[]);


  return (
    <div className="min-h-screen flex flex-col bg-bgDark2">
      <Navbar></Navbar>

      <div className="bg-bgDark2">
        <Filter filterData={filterData} category={category} setCategory={setCategory}></Filter>
        <div className="w-11/12 max-w-[1000px] mx-auto flex flex-wrap justify-center items-center min-h-[50vh]">
          {
            loading ? (<Spinner></Spinner>) : (<Cards courses={courses} category={category}></Cards>)
          }
        </div>
      </div>

      
    </div>
  );
};

export default App;
