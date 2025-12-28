"use client"

import * as React from "react"
import { Slider } from "@/components/ui/slider"
import { Label } from "@/components/ui/label"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"

interface TimeSliderProps {
    value: number
    onValueChange: (value: number) => void
}

export function TimeSlider({ value, onValueChange }: TimeSliderProps) {
    return (
        <Card>
            <CardHeader>
                <CardTitle>Time Horizon</CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
                <div className="flex justify-between">
                    <Label>Investment Period</Label>
                    <span className="text-sm font-bold text-primary">{value} Years</span>
                </div>
                <Slider
                    value={[value]}
                    onValueChange={(vals) => onValueChange(vals[0])}
                    min={1}
                    max={30}
                    step={1}
                    className="w-full"
                />
                <p className="text-xs text-muted-foreground">
                    Adjust the slider to see how your returns project over time.
                </p>
            </CardContent>
        </Card>
    )
}
