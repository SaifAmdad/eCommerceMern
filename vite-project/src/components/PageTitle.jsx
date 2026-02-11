import React from "react";
import { Helmet } from "react-helmet";

const PageTitle = (props) => {
  return (
    <>
      <Helmet>
        <title>{props.tilte}</title>
        <meta name="description" content="Helmet application" />
      </Helmet>
    </>
  );
};

export default PageTitle;
