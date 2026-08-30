import React from "react";
import me from "../images/me.jpg";

const Avatar = ({ className = "" }) => {
  const styles = {
    borderRadius: "50%",
  };

  return (
    <img
      src={me}
      alt="Selina Hsu"
      className={className}
      style={styles}
    />
  );
};

export default Avatar;
