import Navbar from "../components/Navbar";

function MainLayout({ children }) {
  return (
    <div>
      <Navbar />

      <main>
        {children}
      </main>

      <footer>
        <p>© 2026 FreelanceFlow</p>
      </footer>
    </div>
  );
}

export default MainLayout;