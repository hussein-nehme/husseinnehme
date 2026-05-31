import "./App.css";
import operations from "./image/عمليات-المركزية.jpg";

function Emergency() {
  return (
    <section className="emergency">
      <h1>العمليات المركزية</h1>

      <div className="emergency-box">
        <p>
          رقم الهاتف: <span>03/880052</span>
        </p>
                <img src={operations} alt="operations" />

      </div>
    </section>
  );
}

export default Emergency;