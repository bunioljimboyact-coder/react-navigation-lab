import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import 'bootstrap/dist/css/bootstrap.min.css';

function About() {
  return (
    <section id="about" className="py-5">
      <div className="container text-center">
        <h2 className="mb-3">About Page</h2>
        <p className="lead">We are dedicated to providing high-quality services that meet your needs.</p>
      </div>
    </section>
  );
}

function Services() {
  return (
    <section id="services" className="py-5">
      <div className="container text-center">
        <h2 className="mb-3">Services Page</h2>
        <p className="lead">Our services include web development, design, and support for businesses.</p>
      </div>
    </section>
  );
}

function Contact() {
  return (
    <section id="contact" className="py-5">
      <div className="container text-center">
        <h2 className="mb-3">Contact Page</h2>
        <p className="lead">Get in touch with us at <a href="mailto:Jimboy@example.com">info@example.com</a></p>
      </div>
    </section>
  );
}


function Home() {
  return (
    <div className="text-center">
      <h2>Welcome to the Home Page</h2>
      <p><a className="btn btn-outline-info" href="https://react.dev" target="_blank" rel="noreferrer">Go to React Docs</a></p>
      <p>
        <a className="btn btn-outline-success" href="/files/guide.pdf" target="_blank">Download Guide (PDF)</a>
        <a className="btn btn-outline-success ms-2" href="/files/manual.docx" target="_blank">Manual Guide (DOCX)</a>
      </p>
      <p>
      <a className="btn btn-outline-dark" href="#section1">Jump to Section 1</a>
      <a className="btn btn-outline-dark ms-2" href="#section2">Jump to Section 2</a>
      </p>
      <div style={{ marginTop: "200px" }} id="section1">
        <h3>Section 1</h3>
        <p>This is a specific point in the page.</p>
      </div>
      <div style={{ marginTop: "200px" }} id="section2">
        <h3>Section 2</h3>
        <p>This is a specific point in the page.</p>
      </div>
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <nav className="navbar navbar-expand-lg navbar-dark bg-dark">
        <div className="container-fluid">
          <Link className="navbar-brand" to="/">My React Lab</Link>
          <div className="collapse navbar-collapse">
            <ul className="navbar-nav me-auto">
              <li className="nav-item">
                <Link className="nav-link" to="/">Home</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/about">About</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/contact">Contact</Link>
              </li>
              <li className="nav-item">
                <Link className="nav-link" to="/services">Services</Link>
              </li>
            </ul>
          </div>
        </div>
      </nav>

      <div className="container mt-4">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/services" element={<Services />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}
