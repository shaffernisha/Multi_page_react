import { BrowserRouter, Routes, Route, Link, useNavigate, useParams } from "react-router-dom";

// ----------------------------
// DUMMY USER DATA
// ----------------------------
const users = [
  { id: 1, name: "Aarav Kumar", class: "KG 1", age: 4, email: "aarav.k@mail.com", notes: "Very active and loves painting." },
  { id: 2, name: "Meera Sharma", class: "KG 2", age: 5, email: "meera.s@mail.com", notes: "Enjoys storytelling and drawing rainbows." },
  { id: 3, name: "Rohan Patel", class: "Nursery", age: 3, email: "rohan.p@mail.com", notes: "Playful and loves building blocks." },
  { id: 4, name: "Sara Thomas", class: "KG 1", age: 4, email: "sara.t@mail.com", notes: "Very friendly and curious about nature." },
  { id: 5, name: "Vihaan Mehta", class: "Nursery", age: 3, email: "vihaan.m@mail.com", notes: "Energetic kid who loves running games." },
  { id: 6, name: "Anaya Gupta", class: "KG 2", age: 5, email: "anaya.g@mail.com", notes: "Super creative and loves craft activities." },
  { id: 7, name: "Kabir Singh", class: "KG 1", age: 4, email: "kabir.s@mail.com", notes: "Enjoys puzzles and memory games." },
  { id: 8, name: "Zara Ali", class: "KG 2", age: 5, email: "zara.a@mail.com", notes: "Soft-spoken but very quick learner." },
  { id: 9, name: "Arjun Reddy", class: "Nursery", age: 3, email: "arjun.r@mail.com", notes: "Loves music and dancing." },
  { id: 10, name: "Diya Nair", class: "KG 1", age: 4, email: "diya.n@mail.com", notes: "Very organized and enjoys role-play." }
];

// ----------------------------
// NAVBAR
// ----------------------------
function NavBar() {
  return (
    <header className="site-header">
      <div className="nav-wrap container">
        <div className="brand">SUNRISE KINDERGARTEN</div>
        <ul className="nav-list">
          <li><Link to="/" className="active">Home</Link></li>
          <li><Link to="/about">About</Link></li>
          <li><Link to="/users">Children</Link></li>
        </ul>
      </div>
    </header>
  );
}

// ----------------------------
// HOME PAGE
// ----------------------------
function Home() {
  return (
    <main className="container hero">
      <h1>Welcome to SUNRISE</h1>
      <p className="hero-sub">A perfect learning center for your little stars!</p>

      <div className="home-content">
        <p>
          At Sunrise Kindergarten, we believe that every child is a blooming flower.
          Our goal is to nurture creativity, imagination, curiosity, and kindness in
          a safe and joyful environment.
        </p>

        <ul className="home-points">
          <li>✔ Play-based learning</li>
          <li>✔ Activity-filled classrooms</li>
          <li>✔ Experienced, caring teachers</li>
          <li>✔ Safe & colorful environment</li>
          <li>✔ Personality development</li>
        </ul>
      </div>

      <img src="/assets/kid.jpg" alt="Kids" className="hero-img" />
    </main>
  );
}

// ----------------------------
// ABOUT PAGE
// ----------------------------
function About() {
  const navigate = useNavigate();

  return (
    <main className="container">
      <h1>About SUNRISE KINDERGARTEN</h1>
      <p className="hero-sub">A colorful world where kids learn through fun, creativity, and joy!</p>

      <div className="features-grid">

        <div className="feature-card"><h3>🎨 Creative Learning</h3><p>Hands-on activities that spark imagination.</p></div>
        <div className="feature-card"><h3>📚 Smart Curriculum</h3><p>Play-based learning designed for young minds.</p></div>
        <div className="feature-card"><h3>🤸 Outdoor Fun</h3><p>Safe playgrounds to explore and enjoy.</p></div>
        <div className="feature-card"><h3>❤️ Friendly Teachers</h3><p>Caring staff focusing on happiness and growth.</p></div>
        <div className="feature-card"><h3>🎶 Music & Dance</h3><p>Daily activities to build rhythm and confidence.</p></div>
        <div className="feature-card"><h3>🍎 Healthy Snacks</h3><p>Nutritious snacks provided every day.</p></div>
        <div className="feature-card"><h3>🧩 Problem Solving</h3><p>Brain games to boost memory and logic.</p></div>
        <div className="feature-card"><h3>🌟 Personality Growth</h3><p>Activities to improve communication & leadership.</p></div>
        <div className="feature-card"><h3>🏫 Language Skills</h3><p>Fostering early reading, writing, and speaking skills.</p></div>
        <div className="feature-card"><h3>🖌 Art & Craft</h3><p>Encouraging creativity through drawing, painting & craftwork.</p></div>
        <div className="feature-card"><h3>🧘 Mindfulness & Yoga</h3><p>Building focus, calmness, and body awareness.</p></div>
        <div className="feature-card"><h3>🌍 Cultural Activities</h3><p>Celebrating festivals and global awareness.</p></div>

      </div>

      {/* ⭐ Go Back Button */}
      <div className="back-home-wrap">
        <button className="btn back-home" onClick={() => navigate("/")}>
          ← Go Back to Home
        </button>
      </div>
    </main>
  );
}

// ----------------------------
// USERS LIST
// ----------------------------
function UsersList() {
  return (
    <main className="container">
      <h1>Our Kids</h1>

      <ul className="user-list">
        {users.map((user) => (
          <li key={user.id} className="user-item">
            <Link to={`/users/${user.id}`} className="user-link">
              <div className="avatar">{user.name.split(" ").map(n => n[0]).join("")}</div>
              <div>
                <div className="user-name">{user.name}</div>
                <div className="user-email">{user.class} • Age {user.age}</div>
              </div>
              <span className="chev">›</span>
            </Link>
          </li>
        ))}
      </ul>
    </main>
  );
}

// ----------------------------
// USER DETAIL
// ----------------------------
function UserDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const user = users.find(u => u.id === parseInt(id));

  if (!user) return <p>User not found</p>;

  return (
    <main className="container">
      <div className="detail-card">
        <div className="detail-header">
          <div className="avatar big">{user.name.split(" ").map(n => n[0]).join("")}</div>
          <div className="user-info">
            <h2>{user.name}</h2>
            <p className="muted">{user.class} • Age {user.age}</p>
          </div>
        </div>

        <div className="detail-body">
          <p><strong>Email:</strong> {user.email}</p>
          <p><strong>Notes:</strong> {user.notes}</p>
        </div>

        <button className="btn" onClick={() => navigate("/users")}>← Back to List</button>
      </div>
    </main>
  );
}

// ----------------------------
// MAIN APP
// ----------------------------
export default function App() {
  return (
    <BrowserRouter>
      <NavBar />

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/users" element={<UsersList />} />
        <Route path="/users/:id" element={<UserDetail />} />
      </Routes>

      <footer className="footer">
        © {new Date().getFullYear()} SUNRISE KINDERGARTEN — shaffernisha
      </footer>
    </BrowserRouter>
  );
}
