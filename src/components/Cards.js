import React from "react";

function Cards() {
  return (
    <section className="py-5">
      <div className="container">
        <div className="row">

          <div className="col-md-4">
            <div className="card shadow">
              <div className="card-body">
                <h5 className="card-title">React Basics</h5>
                <p className="card-text">
                  Learn components, props, and state.
                </p>
                <button className="btn btn-primary">Learn More</button>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow">
              <div className="card-body">
                <h5 className="card-title">Bootstrap UI</h5>
                <p className="card-text">
                  Build responsive layouts easily.
                </p>
                <button className="btn btn-primary">Learn More</button>
              </div>
            </div>
          </div>

          <div className="col-md-4">
            <div className="card shadow">
              <div className="card-body">
                <h5 className="card-title">Projects</h5>
                <p className="card-text">
                  Apply your knowledge by building projects.
                </p>
                <button className="btn btn-primary">Learn More</button>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}

export default Cards;
