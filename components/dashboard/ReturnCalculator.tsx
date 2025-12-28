"use client"

import * as React from "react"
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts'
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { RiskProfile } from "@/lib/constants"
import { generateProjectionData } from "@/lib/calculations"

interface ReturnCalculatorProps {
    initialAmount: number
    years: number
    riskProfile: RiskProfile
}

export function ReturnCalculator({ initialAmount, years, riskProfile }: ReturnCalculatorProps) {
    const data = React.useMemo(() =>
        generateProjectionData(initialAmount, years, riskProfile),
        [initialAmount, years, riskProfile]
    );

    const finalValue = data[data.length - 1].amount;
    const potentialTotalReturn = ((finalValue - initialAmount) / initialAmount) * 100;

    return (
        <Card className="col-span-1 md:col-span-2">
            <CardHeader>
                <CardTitle>Projected Returns</CardTitle>
            </CardHeader>
            <CardContent>
                <div className="mb-4 flex items-end justify-between">
                    <div>
                        <p className="text-sm text-muted-foreground">Projected Value in {years} Years</p>
                        <p className="text-3xl font-bold">${finalValue.toLocaleString()}</p>
                    </div>
                    <div className="text-right">
                        <p className="text-sm text-muted-foreground">Total Return</p>
                        <p className="text-xl font-bold text-green-500">+{potentialTotalReturn.toFixed(1)}%</p>
                    </div>
                </div>

                <div className="h-[300px] w-full">
                    <ResponsiveContainer width="100%" height="100%">
                        <AreaChart data={data} margin={{ top: 10, right: 0, left: 0, bottom: 0 }}>
                            <defs>
                                <linearGradient id="colorAmount" x1="0" y1="0" x2="0" y2="1">
                                    <stop offset="5%" stopColor="#8884d8" stopOpacity={0.8} />
                                    <stop offset="95%" stopColor="#8884d8" stopOpacity={0} />
                                </linearGradient>
                            </defs>
                            <XAxis
                                dataKey="year"
                                tick={{ fontSize: 12 }}
                                tickFormatter={(value) => `Y${value}`}
                            />
                            <YAxis
                                tick={{ fontSize: 12 }}
                                tickFormatter={(value) => `$${(value / 1000).toFixed(0)}k`}
                                width={40}
                            />
                            <CartesianGrid strokeDasharray="3 3" vertical={false} />
                            <Tooltip
                                formatter={(value: any) => [`$${Number(value).toLocaleString()}`, 'Value']}
                                labelFormatter={(label) => `Year ${label}`}
                            />
                            <Area
                                type="monotone"
                                dataKey="amount"
                                stroke="#8884d8"
                                fillOpacity={1}
                                fill="url(#colorAmount)"
                            />
                            <Area
                                type="monotone"
                                dataKey="min"
                                stackId="1"
                                stroke="#82ca9d"
                                fill="#82ca9d"
                                fillOpacity={0.1}
                                strokeDasharray="5 5"
                            />
                            <Area
                                type="monotone"
                                dataKey="max"
                                stackId="2" // Wait, min/max for range? Area chart usually stacked. I'll just show main amount for simplicity or a range.
                                stroke="#ffc658"
                                fill="none"
                                strokeDasharray="5 5"
                            />
                        </AreaChart>
                    </ResponsiveContainer>
                </div>
            </CardContent>
        </Card>
    )
}
