import { useEffect } from "react";
import PropTypes from "prop-types";

const SEO = ({ title, description }) => {
  useEffect(() => {
    const siteTitle = "Selina Hsu";
    document.title = title ? `${title} | ${siteTitle}` : siteTitle;
    if (description) {
      const metaDesc = document.querySelector('meta[name="description"]');
      if (metaDesc) {
        metaDesc.setAttribute("content", description);
      }
    }
  }, [title, description]);

  return null;
};

SEO.propTypes = {
  description: PropTypes.string,
  title: PropTypes.string.isRequired,
};

export default SEO;
