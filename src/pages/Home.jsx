import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      <div
        style={{
          backgroundColor: "#cdd9dd",
          display: "flex",
          minHeight: "100vh",
          alignItems: "center",
          justifyContent: "center",
          padding: "20px",
        }}
      >
        {/* Left Side - Image */}
        <div
          className="col-md-6"
          style={{ flex: 1, textAlign: "center", position: "relative" ,       flex: "1 1 400px", 
}}
        >
          <img
            src="./header2.png"
            alt="" className="img-fluid"
            style={{
              width: "600px",
              height: "600px",
              objectFit: "cover",
              position: "absolute", 
              top: 0,
              left: 0,
              right: 0,
              bottom: 0,
              margin: "auto",
              zIndex: 1,
            }}
          />

          <img
            src="/home.png"
            alt="home" className="img-fluid"
            style={{
              width: "500px",
              height: "500px",
              borderRadius: "50%",
              objectFit: "cover",
              position: "relative",
              zIndex: 2,
            }}
          />
        </div>

        {/* Right Side - Content */}
        <div className="col-md-6" style={{       flex: "1 1 400px"
, padding: "20px" }}>
          <h1
            style={{
              fontFamily: '"Knewave", system-ui',
              fontSize: "100px",
              color: "#8d6249",
            }}
          >
            ContactBook
          </h1>

          <p
            style={{
              marginTop: "10px",
              fontSize: "18px",
              textAlign: "justify",
            }}
          >
            ContactBook is a simple and efficient platform designed to help
            users manage all their contacts in one convenient place. It allows
            users to easily add, edit, and update contact details without any
            complexity. With its organized structure and user-friendly
            interface, ContactBook ensures that you can quickly access and
            maintain your contacts whenever needed.
          </p>

          <div className="mt-5">
            <Link to={"/form"} className=" btn1 btn text-light">
              Add Contacts
            </Link>
          </div>
        </div>
      </div>

      <div
        style={{
          backgroundColor: "#cdd9dd",
          display: "flex",
          minHeight: "100vh",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
<div
  style={{
    backgroundColor: "#cdd9dd",
    display: "flex",
    minHeight: "100vh",
    alignItems: "center",
    justifyContent: "center",
    padding: "20px",
  }}
>
  {/* Left Side - Content */}
  <div className="col-md-6" style={{ flex: 1, padding: "20px" }}>
      <h3
            style={{
              fontFamily: '"Lexend", sans-serif',
              fontSize: "70px",
              color: "#7b7160",
            }}
          >
            Manage Your Contacts
          </h3>
    <p
      style={{
        marginTop: "10px",
        fontSize: "18px",
        textAlign: "justify",
      }}
    >
      Staying connected is easier with ContactBook, a smart solution for
      managing your contacts effortlessly. You can quickly add, edit,
      and organize details in a clean and user-friendly interface. It
      helps you keep everything in one place, making access fast and
      convenient whenever you need it.
    </p>

    <div className="mt-5">
      <Link to={"/list"} className="btn btn1 text-light">
        Show Contacts
      </Link>
    </div>
  </div>

  {/* Right Side - Image */}
  <div
    className="col-md-6"
    style={{ flex: 1, textAlign: "center", position: "relative" }}
  >
    <img
      src="./header2.png"
      alt=""
      style={{
        width: "600px",
        height: "600px",
        objectFit: "cover",
        position: "absolute",
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        margin: "auto",
        zIndex: 1,
      }}
    />

    <img
      src="/home2.png"
      alt="home"
      style={{
        width: "500px",
        height: "500px",
        borderRadius: "50%",
        objectFit: "cover",
        position: "relative",
        zIndex: 2,
      }}
    />
  </div>
</div>
      </div>
    </>
  );
}

export default Home;
