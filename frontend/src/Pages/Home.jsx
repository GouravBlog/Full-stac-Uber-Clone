import "./Home.css";

const Home = () => {
  return (
    <>
      <div className="container">
        <div className="map">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3774.2125429639514!2d72.8346543!3d18.9219841!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3be7d1c73a0d5cad%3A0xc70a25a7209c733c!2sGateway%20Of%20India%20Mumbai!5e0!3m2!1sen!2sin!4v1782372880314!5m2!1sen!2sin"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </div>
        <div className="trip">
          <h1>Find a trip</h1>
          <div className="input-div">
            <input
              type="text"
              placeholder="Add a Pick-up location"
              style={{ marginBottom: "15px" }}
            />
            <input type="text" placeholder="Enter Your Destination" />
            <div className="line"></div>
          </div>
        </div>
      </div>
    </>
  );
};

export default Home;
