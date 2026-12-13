import React from "react";
import PropTypes from "prop-types";
import Navbar from "./navbar";
import "./layout.css";

const Layout = ({ children }) => {
  return (
    <>
      <Navbar siteTitle="Selina Hsu" />
      <div
        style={{
          margin: `0 auto`,
          maxWidth: 1000,
        }}
      >
        <div
          style={{
            margin: "2rem",
          }}
        >
          <main>{children}</main>
          <footer></footer>
        </div>
      </div>
    </>
  );
};

Layout.propTypes = {
  children: PropTypes.node.isRequired,
};

export default Layout;
