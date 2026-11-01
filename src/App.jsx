import "./App.css";
import Header from "./components/Header/Header";
import BannerUI from "./components/BannerUI/BannerUI";
import Card from "./components/Card/Card";
import Footer from "./components/Footer/Footer";
import { movies } from "./Data/Data";

import './App.css'
import Header from './components/Header/Header'
import Banner from './components/Banner/Banner'
function App() {
  

return (
  <>
    <Header />
    <Banner />
  </>
);
function App() {
  return (
    <>
      <Header />
      <BannerUI />

      {/* temporary test area until the teammate's Row is ready */}
      <main style={{ padding: "40px 4% 80px" }}>
        <h2 style={{ marginBottom: 16 }}>Popular on Netflix</h2>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
            gap: 60,
          }}
        >
          {movies.map((m) => (
            <Card key={m.id} movie={m} />
          ))}
        </div>
      </main>

      <Footer />
    </>
  );
}

export default App;
