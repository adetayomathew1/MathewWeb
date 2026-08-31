import React from "react";

export const Services = (props) => {
  return (
    <div id="projects" className="text-center">
      <div className="container">
        <div className="section-title">
          <h2>My Projects</h2>
          <p>
            A collection of hands-on lab series and real-world builds across Active Directory, Microsoft 365, Azure Cloud, CCTV, and Networking.
          </p>
        </div>
        <div className="row" style={{ display: "flex", flexWrap: "wrap" }}>
          {props.data
            ? props.data.map((d, i) => (
                <div
                  key={`${d.name}-${i}`}
                  className="col-md-4"
                  style={{ display: "flex", flexDirection: "column", marginBottom: "30px" }}
                >
                  <i className={d.icon}></i>
                  <div
                    className="service-desc"
                    style={{ display: "flex", flexDirection: "column", flexGrow: 1 }}
                  >
                    <h3>{d.name}</h3>
                    <p>{d.text}</p>
                    {d.tags && (
                      <p>
                        {d.tags.map((tag, j) => (
                          <span
                            key={j}
                            style={{
                              display: "inline-block",
                              background: "#5ca9fb",
                              color: "#fff",
                              borderRadius: "3px",
                              padding: "2px 8px",
                              margin: "2px",
                              fontSize: "12px",
                              fontWeight: "600",
                            }}
                          >
                            {tag}
                          </span>
                        ))}
                      </p>
                    )}
                    <div style={{ marginTop: "auto", paddingTop: "10px" }}>
                      {d.link && !d.link.startsWith("#") && (
                        <a
                          href={d.link}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="btn btn-custom btn-sm"
                        >
                          View on GitHub
                        </a>
                      )}
                      {d.link && d.link.startsWith("#") && (
                        <a
                          href={d.link}
                          className="btn btn-custom btn-sm page-scroll"
                        >
                          See Details
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              ))
            : "loading"}
        </div>
      </div>
    </div>
  );
};
