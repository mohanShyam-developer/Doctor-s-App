import { useEffect } from "react";
import { useState } from "react";
import Doctorcard from "./Doctorcard";

function Home({ newdoctor }) {
  let [doctors, setDoctors] = useState([]);
  let [search, setSearch] = useState("");
  let [specialization, setSpecialization] = useState("");

  function fetchdata() {
    let data = [
      {
        id: 1,
        name: "Dr. Aarav Sharma",
        age: 34,
        gender: "Male",
        specialization: "Cardiologist",
        salary: 900000,
      },

      {
        id: 2,
        name: "Dr. Ananya Reddy",
        age: 29,
        gender: "Female",
        specialization: "Neurologist",
        salary: 850000,
      },

      {
        id: 3,
        name: "Dr. Vikram Patel",
        age: 41,
        gender: "Male",
        specialization: "Orthopedic",
        salary: 1200000,
      },

      {
        id: 4,
        name: "Dr. Meera Nair",
        age: 32,
        gender: "Female",
        specialization: "Dermatologist",
        salary: 780000,
      },

      {
        id: 5,
        name: "Dr.Shyam Singh",
        age: 38,
        gender: "Male",
        specialization: "ENT Specialist",
        salary: 950000,
      },

      {
        id: 6,
        name: "Dr. Kavya Singh",
        age: 27,
        gender: "Female",
        specialization: "Pediatrician",
        salary: 720000,
      },
    ];

    setDoctors(data);
  }
  useEffect(() => {
    fetchdata();
  }, []);

  useEffect(() => {
    if (newdoctor) {
      setDoctors((prev) => [...prev, newdoctor]);
    }
    console.log(search, specialization);
  }, [newdoctor]);

  const filterdata = doctors.filter((val) => {
    console.log();
    return (
      val.name.toLowerCase().includes(search) &&
      (specialization == "" || specialization == val.specialization)
    );
  });
  return (
    <div>
      <div className="filters">
        <input
          type="text"
          value={search}
          placeholder="search your doctor"
          onChange={(e) => setSearch(e.target.value)}
          className="textfield"
        />

        <select
          name=""
          id=""
          value={specialization}
          onChange={(e) => setSpecialization(e.target.value)}
        >
          <option value="Muslces">muscles</option>
          <option value="Heart">heart</option>
          <option value="Bones">bones</option>
        </select>
      </div>
      <div className="doctorcontainer">
        {filterdata.length > 0 ? (
          filterdata.map((val) => (
            <Doctorcard
              key={val.id}
              name={val.name}
              gender={val.gender}
              specialization={val.specialization}
            />
          ))
        ) : (
          <h2>no doctors found</h2>
        )}
      </div>
    </div>
  );
}

export default Home;
