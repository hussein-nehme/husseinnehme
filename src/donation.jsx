import "./style.css";

function Donation() {
  return (
    <>
      <section className="form-section">
        <h1>استمارة التبرع بالدم</h1>

        <form>
          <input type="text" placeholder="الاسم الثلاثي" />
          <input type="number" placeholder="العمر" />
          <input type="text" placeholder="رقم الهاتف" />
          <input type="text" placeholder="مكان الإقامة" />

          <button type="submit">إرسال</button>
        </form>
      </section>

      <section className="instructions">
        <h2>إرشادات بعد التبرع</h2>

        <ul>
          <li>الراحة بعد التبرع</li>
          <li>شرب الماء</li>
          <li>تجنب الجهد</li>
        </ul>
      </section>
    </>
  );
}

export default Donation;