import "./FindMentors.css";

export default function MentorSearch() {
  const mentors = [
    {
      name: "Emily Carter",
      title: "Professional Chef",
      rating: "4.9 (204)",
      city: "Paris, FR",
      price: 50,
      tags: ["Cooking", "Baking", "Healthy Meals"],
      img: "https://images.unsplash.com/photo-1502685104226-ee32379fefbe",
    },
    {
      name: "Lucas Meyer",
      title: "Guitar Instructor",
      rating: "5.0 (178)",
      city: "Berlin, DE",
      price: 40,
      tags: ["Guitar", "Fingerstyle", "Music Theory"],
      img: "https://images.unsplash.com/photo-1544725176-7c40e5a2c9f9",
    },
    {
      name: "Sofia Arora",
      title: "Art & Drawing Mentor",
      rating: "4.8 (250)",
      city: "Mumbai, IN",
      price: 35,
      tags: ["Sketching", "Watercolor", "Portraits"],
      img: "https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e",
    },
    {
      name: "David Kim",
      title: "Fitness & Strength Coach",
      rating: "5.0 (310)",
      city: "Seoul, KR",
      price: 45,
      tags: ["Fitness", "Muscle Gain", "Nutrition"],
      img: "https://images.unsplash.com/photo-1599058917212-d750089bc07e",
    },
    {
      name: "Ana Ribeiro",
      title: "Professional Dancer",
      rating: "4.9 (188)",
      city: "Rio de Janeiro, BR",
      price: 38,
      tags: ["Dance", "Choreography", "Flexibility"],
      img: "https://images.unsplash.com/photo-1485206412256-701ccc5b93ca",
    },
    {
      name: "Marco Silva",
      title: "Photography Coach",
      rating: "4.7 (97)",
      city: "Lisbon, PT",
      price: 55,
      tags: ["Photography", "Editing", "Lighting"],
      img: "https://images.unsplash.com/photo-1544005313-94ddf0286df2",
    },
    {
      name: "Hina Tanaka",
      title: "Japanese Language Mentor",
      rating: "4.9 (145)",
      city: "Tokyo, JP",
      price: 30,
      tags: ["Japanese", "Speaking", "Grammar"],
      img: "https://images.unsplash.com/photo-1544005313-3b11b3b6e6da",
    },
    {
      name: "Tom Walker",
      title: "Woodworking Mentor",
      rating: "4.8 (121)",
      city: "Denver, USA",
      price: 60,
      tags: ["Carpentry", "Craft", "Wood Tools"],
      img: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e",
    },
  ];

  return (
    <div className="find-page">
      {/* HERO */}
      <section className="find-hero">
        <h1 className="fade-down">Find Your Perfect Mentor</h1>
        <p className="fade-down delay-1">
          Choose from hundreds of real-life skill mentors ready to guide you.
        </p>

        <div className="find-search fade-up delay-2">
          <input
            type="text"
            placeholder="Search music, cooking, art, language..."
          />
          <select>
            <option>All Categories</option>
            <option>Music</option>
            <option>Cooking</option>
            <option>Art</option>
            <option>Photography</option>
            <option>Fitness</option>
            <option>Programming</option>
          </select>
        </div>
      </section>

      {/* HEADER */}
      <div className="find-header fade-down delay-1">
        <h2>{mentors.length} Mentors Available</h2>

        <select className="sort-select">
          <option>Recommended</option>
          <option>Price: Low → High</option>
          <option>Price: High → Low</option>
          <option>Rating</option>
        </select>
      </div>

      {/* GRID */}
      <div className="mentor-grid">
        {mentors.map((m, i) => (
          <div key={i} className="mentor-card fade-up">
            <img src={m.img} alt="" className="mentor-img" />

            <h3>{m.name}</h3>
            <p className="mentor-title">{m.title}</p>

            <div className="mentor-rating">
              ⭐ {m.rating} · {m.city}
            </div>

            <div className="mentor-tags">
              {m.tags.map((t, idx) => (
                <span key={idx}>{t}</span>
              ))}
            </div>

            <div className="mentor-bottom">
              <p className="mentor-price">
                ${m.price} <span>per hour</span>
              </p>
              <button>View Profile</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
