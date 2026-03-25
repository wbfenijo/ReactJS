import "./App.css";
import { Memo } from "./Memo";
import RefHook from "./RefHook";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Link,
  useNavigate,
  Outlet,
} from "react-router-dom";
//npm run dev -- --host 127.0.0.1 --port 3000
const Search = () => <input placeholder="Search" />;
const Header = () => {
  return (
    <div className="header">
      <h1 style={{ marginRight: 10, marginLeft: 10 }}>Zdravim</h1>
      <Search />
      <ul style={{}}>
        <li>Diss</li>
        <li>Spic</li>
        <li>Mlin</li>
      </ul>
    </div>
  );
};

const Home = () => {
  const navigate = useNavigate();

  return (
    <div>
      <h2>Home Page</h2>
      <button onClick={() => navigate("/contact")}>Go to Contact</button>
    </div>
  );
};

const About = () => (
  <div>
    <h2>About Page</h2>
    <nav>
      <ul>
        <li>
          <Link to="team">Our Team</Link>
        </li>
        <li>
          <Link to="company">Our Company</Link>
        </li>
      </ul>
    </nav>
    <Outlet />
  </div>
);

const Contact = () => <h2>Contact Page</h2>;
const Team = () => <h2>Team Page</h2>;
const Company = () => <h2>Company Page</h2>;

function App() {
  return (
    <>
      <Header />
      <Memo />
      <RefHook />
      <Router>
        <nav>
          <ul>
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </nav>
        {/*Implementing Routes for respective Path */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />}>
            <Route path="team" element={<Team />} />
            <Route path="company" element={<Company />} />
          </Route>
          <Route path="/contact" element={<Contact />} />
        </Routes>
      </Router>
    </>
  );
}
export default App;
