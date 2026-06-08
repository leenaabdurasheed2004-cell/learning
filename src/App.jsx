import { BrowserRouter as Router, Routes, Route } from "react-router-dom"
import Navbar from "./components/nav/Navbar"
import Footer from "./components/footer/Footer"
import Home from "./pages/Home"
import ProgramPage from "./pages/ProgramPage"
import Detail from "./pages/Detail"
import Enroll from "./pages/Enroll"
import SignIn from "./pages/Signin"
import Resources from "./pages/Resources"
import AboutPage from "./pages/About"
import ContactPage from "./pages/Contact"

function App() {
  return (
    <>
      <Router>
        <main className="w-full bg-neutral-50 flex min-h-screen flex-col text-neutral-500">
          {/* Navbar section */}
          <Navbar />

          {/* Routes */}
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/ProgramPage" element={<ProgramPage />} />
            <Route path="/signin" element={<SignIn />} />
            <Route path="/program/detail" element={<Detail />} />
            <Route path="/program/enroll-program-title" element={<Enroll />} />
            <Route path="resources" element={<Resources />} />
            <Route path="about" element={<AboutPage />} />
            <Route path="contact" element={<ContactPage />} />

          </Routes>

          {/* Footer Section */}
          <Footer />
        </main>
      </Router>
    </>
  )
}

export default App
