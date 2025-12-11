export default function App() {
  const [activePage, setActivePage] = useState("dashboard");

  return (
    <div className="container">
      <Navbar setActivePage={setActivePage} />  {/* <-- FIX */}
      
      <div className="layout">
        <div className="main-content">
          {activePage === "dashboard" && (
            <Dashboard setActivePage={setActivePage} />
          )}

          {activePage === "bar" && <BarPage />}
          {activePage === "about" && <AboutPage />}
        </div>
      </div>
    </div>
  );
}
