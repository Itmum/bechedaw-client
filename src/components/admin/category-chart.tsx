"use client";

import { Bar, BarChart, LabelList, ResponsiveContainer, Tooltip, XAxis, YAxis } from "recharts";
import type { Stats } from "@/lib/types";

// Docs: https://recharts.github.io/en-US/api/BarChart
export function CategoryChart({ categories }: Pick<Stats, "categories">) {
  return (
    <section className="mt-8 rounded-xl border p-5">
      <h2 className="text-xl font-semibold">Active products in every category</h2>

      {/* 44px for every category, so the bars always have enough space */}
      <ResponsiveContainer width="100%" height={categories.length * 44} className="mt-5">
        <BarChart data={categories} layout="vertical" margin={{ right: 32 }}>
          <XAxis type="number" hide />
          <YAxis
            type="category"
            dataKey="name"
            width={140}
            axisLine={false}
            tickLine={false}
            tick={{ fill: "var(--foreground)" }}
          />
          <Tooltip cursor={{ fill: "var(--muted)" }} />
          <Bar dataKey="products" name="Products" fill="var(--primary)" barSize={18} radius={[0, 4, 4, 0]}>
            <LabelList dataKey="products" position="right" fill="var(--foreground)" />
          </Bar>
        </BarChart>
      </ResponsiveContainer>
    </section>
  );
}
