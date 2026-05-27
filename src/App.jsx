import Navbar from "./components/Navbar";
import Section from "./components/Section";
import Doctorcard from "./components/Doctorcard";
import Adddoctor from "./components/Adddoctor";
import Footer from "./components/Footer";

import "./App.css";

function App() {
  return (
    <div className="app">

      {/* Animated Background */}

      <div className="blob blob1"></div>
      <div className="blob blob2"></div>
      <div className="blob blob3"></div>

      <Navbar />

      <Section />

      <div className="doctorcontainer">

        <Doctorcard
          name="Dr.Aadhya Sen"
          specialization="Neurosurgeon"
          gender="Female"
        />

        <Doctorcard
          name="Dr.Arjun Malhotra"
          specialization="Pediatrician"
          gender="Male"
        />

        <Doctorcard
          name="Dr.Kiara Mehta"
          specialization="Cardiologist"
          gender="Female"
        />

        <Doctorcard
          name="Dr.Reyansh Kapoor"
          specialization="Dermatologist"
          gender="Female"
        />

        <Doctorcard
          name="Dr.Mohan Verma"
          specialization="Orthopedic Surgeon"
          gender="Male"
        />

      </div>

      <Adddoctor />

      <Footer />

    </div>
  );
}

export default App;