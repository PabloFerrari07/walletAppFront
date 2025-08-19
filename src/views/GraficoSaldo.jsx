import React from "react";
import { PieChart, Pie, Cell, Legend, ResponsiveContainer } from "recharts";

const GraficoSaldo = ({ porcentaje }) => {
  const restante = Math.max(0, porcentaje); // Evita valores negativos
  const gastado = 100 - restante;

  const data = [
    { name: "Restante", value: restante },
    { name: "Gastado", value: gastado },
  ];

  const COLORS = ["#4CAF50", "#F44336"]; // verde y rojo

  return (
    <div className="w-full md:w-1/2 lg:w-1/3 mx-auto">
      <ResponsiveContainer width="100%" height={250}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={60}
            outerRadius={80}
            paddingAngle={3}
            dataKey="value"
            label={({ name, percent }) =>
              `${name}: ${(percent * 100).toFixed(0)}%`
            }
          >
            {data.map((entry, index) => (
              <Cell key={`cell-${index}`} fill={COLORS[index]} />
            ))}
          </Pie>
          <Legend verticalAlign="bottom" height={36} />
        </PieChart>
      </ResponsiveContainer>
      <p className="text-center mt-2 font-semibold">
        Saldo disponible: {restante.toFixed(2)}%
      </p>
    </div>
  );
};

export default GraficoSaldo;
