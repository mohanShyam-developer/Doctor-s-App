import "./styles.css";

function Doctorcard({ name, specialization, gender }) {
  return (
    <div className="doctorcard">

      <div className="doctor-image">
        <img
          src="https://cdn-icons-png.flaticon.com/512/387/387561.png"
          alt=""
        />
      </div>

      <h1>{name}</h1>

      <div className="specialization">
        {specialization}
      </div>

      <p>{gender}</p>

      <button>
        View More
      </button>

    </div>
  );
}

export default Doctorcard;