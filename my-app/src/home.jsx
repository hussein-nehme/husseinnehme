import "./App.css";
import logo from "./image/logo.png.jpg";
import { Link } from "react-router-dom";
import ambulance from "./image/ambulance.jpg";
import rescue from "./image/rec.jpg";
import firefighter from "./image/firefighter.jpg";

function Home() {
  return (
    <>
      <nav className="navbar">
        <img src={logo} className="nav-logo" alt="logo" />

        <div className="nav-links">
          <Link to="/">الرئيسية</Link>
          <Link to="/about">عن الجمعية</Link>
          <Link to="/donation">التبرع بالدم</Link>
          <Link to="/news">آخر المستجدات</Link>
        <Link to= "/emergency">أرقام الطوارئ</Link>
          <Link to="/join">انضم إلينا</Link>
        </div>
      </nav>

      <section className="hero">
        <h1>جمعية الرسالة للإسعاف الصحي</h1>

        <p className="intro">
          نحن جمعية إنسانية، نعمل على تقديم خدمات الإسعاف الأولي والإنقاذ
          والاستجابة السريعة في مختلف المناطق اللبنانية لحماية الأرواح وخدمة
          المجتمع.
        </p>
      </section>

      <section className="features">
        <div className="card">
          <img src={ambulance} alt="إسعافات أولية" />

          <div className="overlay">
            <h3>إسعافات أولية</h3>
            <p>تقديم المساعدة الفورية للمصابين قبل وصول الإسعاف</p>
          </div>
        </div>

        <div className="card">
          <img src={rescue} alt="الإنقاذ" />

          <div className="overlay">
            <h3>الإنقاذ</h3>
            <p>التدخل السريع في الحوادث والكوارث وإنقاذ الأرواح</p>
          </div>
        </div>

        <div className="card">
          <img src={firefighter} alt="الإطفاء" />

          <div className="overlay">
            <h3>الإطفاء</h3>
            <p>السيطرة على الحرائق وحماية الأرواح والممتلكات</p>
          </div>
        </div>
      </section>
    </>
  );
}

export default Home;