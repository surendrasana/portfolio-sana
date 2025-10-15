import { motion } from "framer-motion";
import { Doughnut, Line } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement } from "chart.js";
ChartJS.register(ArcElement, Tooltip, Legend, CategoryScale, LinearScale, PointElement, LineElement);

const Section = ({title, children}) => (
  <section className="section">
    <div className="container">
      <motion.h2 className="fw-bold mb-3" initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}}>{title}</motion.h2>
      <motion.div initial={{opacity:0,y:16}} whileInView={{opacity:1,y:0}} viewport={{once:true}} className="card-neo p-4">
        {children}
      </motion.div>
    </div>
  </section>
);

export default function CaseStudy(){
  const donutData = {
    labels: ["Credit Cards","Loans","Mortgages","Other"],
    datasets: [{
      data: [45, 25, 20, 10],
      backgroundColor: ["#7c5cff","#4fd1c5","#f59e0b","#10b981"],
      borderWidth: 0
    }]
  };
  const lineData = {
    labels: ["Jan","Feb","Mar","Apr","May","Jun","Jul"],
    datasets: [{
      label: "On-time %",
      data: [92,94,93,95,96,95,97],
      borderColor: "#7c5cff",
      fill: false,
      tension: .3
    }]
  };

  return (
    <main>
      <header className="section">
        <div className="container">
          <motion.h1 className="hero-giant fw-800" initial={{opacity:0,y:16}} animate={{opacity:1,y:0}}>
            Global Credit Dashboard
          </motion.h1>
          <p className="soft mt-2">A clean, global credit dashboard — designed for clarity, performance, and transparency.</p>
          <div className="d-flex flex-wrap gap-2 mt-3">
            {["React","Bootstrap","Lucide","Charts","Responsive","Accessibility"].map(s=>(<span key={s} className="chip">{s}</span>))}
          </div>
        </div>
      </header>

      <Section title="1) Accounts & Utilization">
        <p>Combines Account Mix, Active Accounts, and Utilization. Shows totals, balances, utilization %, and exposure per account type.</p>
        <div className="row g-3 mt-1">
          <div className="col-md-4">
            <div className="card-neo p-3">
              <Doughnut data={donutData} />
            </div>
          </div>
          <div className="col-md-8"><div className="card-neo p-3">Account Mix Cards + Coach Tips</div></div>
        </div>
      </Section>

      <Section title="2) Payment & History">
        <p>Visual timeline of payments, on-time % chip, and oldest credit line age.</p>
        <div className="row g-3 mt-1">
          <div className="col-md-12">
            <div className="card-neo p-3">
              <Line data={lineData} />
            </div>
          </div>
        </div>
      </Section>

      <Section title="3) Behavior & Inquiries">
        <p>New accounts opened, hard pulls, and spending changes—explains score fluctuations.</p>
        <div className="row g-3 mt-1">
          <div className="col-md-6"><div className="card-neo p-3">Behavior Cards</div></div>
          <div className="col-md-6"><div className="card-neo p-3">Inquiries Summary</div></div>
        </div>
      </Section>

      <Section title="4) Adverse & Risk Profile">
        <p>Collections, charge-offs, and alt-data (utility/telecom payments).</p>
        <div className="row g-3 mt-1">
          <div className="col-md-12"><div className="card-neo p-3">Risk Table (placeholder)</div></div>
        </div>
      </Section>

      <Section title="5) Banking Insights">
        <p>Income vs expenses vs net flow by month; trend summary for cash flow.</p>
        <div className="row g-3 mt-1">
          <div className="col-md-12"><div className="card-neo p-3">Monthly Bar Rows (placeholder)</div></div>
        </div>
      </Section>

      <Section title="6) Global Comparison">
        <p>Normalized credit scores across countries and visual score bands.</p>
        <div className="row g-3 mt-1">
          <div className="col-md-12"><div className="card-neo p-3">World Map / Bands (placeholder)</div></div>
        </div>
      </Section>
    </main>
  );
}
