import "./App.css";

import redCross from "./image/red-cross.jpg";
import photo from "./image/photo_2026-04-26_20-22-14.jpg";
import ainbaal from "./image/ainbaal.jpg";

function News() {
  return (
    <section className="news">
      <h1>آخر المستجدات</h1>

      <div className="news-card">
        <img src={photo} alt="operations" />
        <h3>بيان العمليات المركزية</h3>
        <p>تم تنفيذ عمليات إنقاذ وإسعاف في عدة مناطق.</p>
      </div>

      <div className="news-card">
        <img src={redCross} alt="red cross" />
        <h3>لقاء تنسيقي</h3>
        <p>تم عقد اجتماع لتعزيز التعاون الإنساني.</p>
      </div>

      <div className="news-card">
        <img src={ainbaal} alt="ainbaal" />
        <h3>حادث سير</h3>
        <p>نقل 3 جرحى إلى المستشفى.</p>
      </div>
    </section>
  );
}

export default News;