"use client";

export default function Livestock() {
  const animals = [
    ["🐄", "Gauri", "Cow", "Healthy"],
    ["🐃", "Moti", "Buffalo", "Healthy"],
    ["🐐", "Sheru", "Goat", "Attention"],
    ["🐄", "Rani", "Cow", "Record Updated"],
  ];

  return (
    <main className="feature-page">

      <div className="feature-head">
        <span className="eyebrow">
          LIVESTOCK MANAGEMENT
        </span>

        <h1>🐄 Livestock Monitoring</h1>

        <p>
          Manage animal profiles, health records and farm-level monitoring.
        </p>
      </div>

      <div className="feature-card">

        <div className="feature-title">
          <h2>My Animals</h2>

          <button
            className="primary-btn"
            onClick={() =>
              alert("Add Animal feature ready for demo.")
            }
          >
            + Add Animal
          </button>
        </div>

        {animals.map(([icon, name, type, status]) => (
          <div className="animal-row" key={name}>

            <div className="animal-icon-large">
              {icon}
            </div>

            <div className="animal-info">
              <b>{name}</b>
              <small>{type} • Farm Animal</small>
            </div>

            <span
              className={
                status === "Attention"
                  ? "animal-status warning"
                  : "animal-status"
              }
            >
              {status}
            </span>

          </div>
        ))}

      </div>

      <button
        className="secondary"
        onClick={() =>
          window.location.href = "/"
        }
      >
        ← Back to Dashboard
      </button>

    </main>
  );
}
