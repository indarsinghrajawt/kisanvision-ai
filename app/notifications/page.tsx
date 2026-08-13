"use client";

export default function Notifications() {
  const notifications = [
    {
      icon: "🌱",
      title: "Crop advisory ready",
      text: "Your latest crop scan has an AI-generated advisory ready for review.",
      time: "Just now",
      new: true,
    },
    {
      icon: "🐄",
      title: "Livestock attention",
      text: "Sheru's livestock record has been marked for follow-up.",
      time: "Today",
      new: true,
    },
    {
      icon: "📋",
      title: "Farm record updated",
      text: "Your recent crop activity has been added to Farm Records.",
      time: "Yesterday",
      new: false,
    },
  ];

  return (
    <main className="feature-page">

      <div className="feature-head">
        <span className="eyebrow">FARM ALERTS</span>

        <h1>🔔 Notifications</h1>

        <p>
          Important updates from your crops, livestock and AI assistant.
        </p>
      </div>

      <div className="feature-card">

        {notifications.map((item) => (
          <div className="notification" key={item.title}>

            <div className="notification-icon">
              {item.icon}
            </div>

            <div>
              <b>{item.title}</b>

              <p>{item.text}</p>

              <small>{item.time}</small>
            </div>

            {item.new && (
              <span className="new">
                NEW
              </span>
            )}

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
