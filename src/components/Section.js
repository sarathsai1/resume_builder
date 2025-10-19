import React from "react";

const Section = ({ title, children }) => {
  return (
    <section className="mb-6">
      <h2 className="text-xl font-semibold border-b pb-1 mb-3">{title}</h2>
      <div>{children}</div>
    </section>
  );
};

export default Section;
