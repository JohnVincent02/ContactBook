import React from 'react'


function Footer() {
  return (
    <div className="mt-5"
      style={{
        backgroundColor:"#7b7160",
        color: "white",
        textAlign: "center",
        padding: "15px",
        marginTop: "20px",
      }}
    >
      <h4 style={{ marginBottom: "10px" }}>ContactBook</h4>

      <p style={{ margin: "5px 0" }}>
        Simple app to manage your contacts easily
      </p>

      <p style={{ margin: "5px 0" }}>
        📧 contactbook@gmail.com
      </p>

      <p style={{ margin: "5px 0" }}>
        📞 +91 98765 43210
      </p>

      <small>© 2026 ContactBook. All rights reserved.</small>
    </div>
  );
}

export default Footer;