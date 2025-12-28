"use client"

import * as React from "react"
import { RiskProfile } from "@/lib/constants"
import { RiskIndicator } from "./RiskIndicator"
import { ReturnCalculator } from "./ReturnCalculator"
import { TimeSlider } from "./TimeSlider"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface DashboardShellProps {
    riskProfile: RiskProfile
    title: string
    description: string
}

export function DashboardShell({ riskProfile, title, description }: DashboardShellProps) {
    const [timeHorizon, setTimeHorizon] = React.useState<number>(10)
    const [initialAmount, setInitialAmount] = React.useState<number>(10000)

    return (
        <div className="flex-1 space-y-4 p-8 pt-6">
            <div className="flex items-center justify-between space-y-2">
                <div>
                    <h2 className="text-3xl font-bold tracking-tight">{title}</h2>
                    <p className="text-muted-foreground">{description}</p>
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                {/* Input Section */}
                <Card className="col-span-1">
                    <CardHeader>
                        <CardTitle>Investment Inputs</CardTitle>
                    </CardHeader>
                    <CardContent className="space-y-4">
                        <div className="grid w-full max-w-sm items-center gap-1.5">
                            <Label htmlFor="amount">Initial Investment ($)</Label>
                            <Input
                                type="number"
                                id="amount"
                                value={initialAmount}
                                onChange={(e) => setInitialAmount(Number(e.target.value))}
                            />
                        </div>
                        {/* Re-using TimeSlider which is a Card basically, maybe cleaner to extract logic. 
                     But Plan said TimeSlider.tsx. I'll render it here. */}
                    </CardContent>
                </Card>

                {/* Time Slider */}
                <div className="col-span-1">
                    <TimeSlider value={timeHorizon} onValueChange={setTimeHorizon} />
                </div>

                {/* Risk Level */}
                <div className="col-span-1 md:col-span-2">
                    <RiskIndicator riskProfile={riskProfile} />
                </div>
            </div>

            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-7">
                <div className="col-span-4 lg:col-span-7">
                    <ReturnCalculator
                        initialAmount={initialAmount}
                        years={timeHorizon}
                        riskProfile={riskProfile}
                    />
                </div>
            </div>
        </div>
    )
}
