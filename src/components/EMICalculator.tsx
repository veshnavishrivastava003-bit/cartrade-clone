import { useMemo, useState } from "react";
import { AreaChart, Area, XAxis, YAxis, Tooltip, ResponsiveContainer, CartesianGrid } from "recharts";
import { formatINR } from "../utils/format";

interface Props {
  price: number;
}

export default function EMICalculator({ price }: Props) {
  const [downPaymentPct, setDownPaymentPct] = useState(20);
  const [tenureYears, setTenureYears] = useState(5);
  const [rate, setRate] = useState(9.5);

  const downPayment = Math.round((price * downPaymentPct) / 100);
  const principal = price - downPayment;

  const { emi, schedule, totalInterest } = useMemo(() => {
    const monthlyRate = rate / 12 / 100;
    const n = tenureYears * 12;
    const emiVal =
      monthlyRate === 0
        ? principal / n
        : (principal * monthlyRate * Math.pow(1 + monthlyRate, n)) /
          (Math.pow(1 + monthlyRate, n) - 1);

    let balance = principal;
    const rows: { month: number; balance: number; principalPaid: number; interestPaid: number }[] = [];
    let totalInt = 0;
    for (let m = 1; m <= n; m++) {
      const interestPortion = balance * monthlyRate;
      const principalPortion = emiVal - interestPortion;
      balance = Math.max(balance - principalPortion, 0);
      totalInt += interestPortion;
      if (m % Math.max(Math.floor(n / 24), 1) === 0 || m === n) {
        rows.push({
          month: m,
          balance: Math.round(balance),
          principalPaid: Math.round(principal - balance),
          interestPaid: Math.round(totalInt),
        });
      }
    }
    return { emi: emiVal, schedule: rows, totalInterest: totalInt };
  }, [principal, rate, tenureYears]);

  const dialAngle = Math.min((downPaymentPct / 100) * 180, 180);

  return (
    <div className="bg-panel text-ivory rounded-lg p-5 flex flex-col gap-5">
      <h3 className="font-display font-semibold text-sm tracking-wide uppercase text-amber">
        Instrument Panel — EMI
      </h3>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between text-xs text-steel">
            <span>Down payment</span>
            <span className="odometer text-amber">{downPaymentPct}%</span>
          </div>
          <input
            type="range"
            min={0}
            max={80}
            value={downPaymentPct}
            onChange={(e) => setDownPaymentPct(Number(e.target.value))}
            className="accent-amber"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between text-xs text-steel">
            <span>Tenure</span>
            <span className="odometer text-amber">{tenureYears} yrs</span>
          </div>
          <input
            type="range"
            min={1}
            max={8}
            value={tenureYears}
            onChange={(e) => setTenureYears(Number(e.target.value))}
            className="accent-amber"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <div className="flex justify-between text-xs text-steel">
            <span>Interest rate</span>
            <span className="odometer text-amber">{rate}%</span>
          </div>
          <input
            type="range"
            min={6}
            max={15}
            step={0.1}
            value={rate}
            onChange={(e) => setRate(Number(e.target.value))}
            className="accent-amber"
          />
        </div>
      </div>

      {/* Gauge-style readout */}
      <div className="flex flex-col sm:flex-row items-center gap-6 bg-asphalt rounded-lg p-5">
        <div className="relative w-40 h-24 shrink-0">
          <svg viewBox="0 0 200 110" className="w-full h-full">
            <path
              d="M 10 100 A 90 90 0 0 1 190 100"
              fill="none"
              stroke="#4A6B7C"
              strokeWidth="10"
              strokeLinecap="round"
              opacity={0.4}
            />
            <path
              d="M 10 100 A 90 90 0 0 1 190 100"
              fill="none"
              stroke="#E8A23D"
              strokeWidth="10"
              strokeLinecap="round"
              strokeDasharray={`${(dialAngle / 180) * 283} 283`}
            />
            <line
              x1="100"
              y1="100"
              x2={100 + 70 * Math.cos(Math.PI - (dialAngle * Math.PI) / 180)}
              y2={100 - 70 * Math.sin(Math.PI - (dialAngle * Math.PI) / 180)}
              stroke="#F7F5F1"
              strokeWidth="3"
            />
            <circle cx="100" cy="100" r="5" fill="#F7F5F1" />
          </svg>
          <p className="absolute bottom-0 left-0 right-0 text-center text-[10px] text-steel odometer">
            down payment
          </p>
        </div>

        <div className="flex-1 grid grid-cols-2 sm:grid-cols-3 gap-4 w-full">
          <div>
            <p className="text-xs text-steel">Monthly EMI</p>
            <p className="odometer text-2xl font-bold text-amber">{formatINR(Math.round(emi))}</p>
          </div>
          <div>
            <p className="text-xs text-steel">Loan amount</p>
            <p className="odometer text-lg">{formatINR(principal)}</p>
          </div>
          <div>
            <p className="text-xs text-steel">Total interest</p>
            <p className="odometer text-lg">{formatINR(Math.round(totalInterest))}</p>
          </div>
        </div>
      </div>

      <div className="h-56 bg-asphalt rounded-lg p-3">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={schedule}>
            <defs>
              <linearGradient id="balGrad" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#E8A23D" stopOpacity={0.5} />
                <stop offset="100%" stopColor="#E8A23D" stopOpacity={0} />
              </linearGradient>
            </defs>
            <CartesianGrid strokeDasharray="3 3" stroke="#4A6B7C" opacity={0.2} />
            <XAxis
              dataKey="month"
              tickFormatter={(m) => `${Math.round(m / 12)}y`}
              stroke="#4A6B7C"
              fontSize={11}
            />
            <YAxis
              tickFormatter={(v) => `${Math.round(v / 100000)}L`}
              stroke="#4A6B7C"
              fontSize={11}
            />
            <Tooltip
              formatter={(v) => formatINR(Number(v ?? 0))}
              labelFormatter={(m) => `Month ${m}`}
              contentStyle={{ background: "#1C1E22", border: "1px solid #4A6B7C" }}
            />
            <Area
              type="monotone"
              dataKey="balance"
              stroke="#E8A23D"
              fill="url(#balGrad)"
              name="Balance remaining"
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}
