"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
// import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/card"
import { Input } from "@/components/input"
import { Label } from "@/components/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/select"
import { Moon, Sun, ArrowLeft, Brain, Calculator, Loader2 , Scale } from "lucide-react"

import {formdata} from "@/types/formdata"



export default function DashboardPage() {
  const [isDark, setIsDark] = useState(false)
  const [isLoading, setIsLoading] = useState(false)
  const [prediction, setPrediction] = useState<number | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [formData, setFormData] = useState( {} as formdata)

const saveTheme = ()=>{
  setIsDark(!isDark)
  window.localStorage.setItem("dark", (!isDark).toString())
}

  useEffect(() => {
    const theme = ()=>{
      const dark = window.localStorage.getItem('dark')
      setIsDark(dark === 'true')
    }
    theme()
    const root = document.documentElement
    if (isDark) {
      root.classList.add("dark")
    } else {
      root.classList.remove("dark")
    }

    getStroedValues()

}, [isDark])

const storeData = ()=>{

  window.localStorage.setItem("formInput", JSON.stringify({ ...formData }))

}


const getStroedValues = ()=>{
  const inputData:formdata = window.localStorage.getItem('formInput')?JSON.parse(window.localStorage.getItem('formInput') as string):{
    age: "",
    gender:'',
    bmi:'',
    bloodpressure:'',
    diabetic:'',
    children:'',
    smoker:'',
    region:''
    
  }
  setFormData(inputData || {} as formdata)
}

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsLoading(true)
    setPrediction(null)
    setError(null)

    try {
      const response = await fetch(`${process.env.NEXT_PUBLIC_API}/predict`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          age: Number(formData.age),
          gender: Number(formData.gender),
          bmi : (Number(formData.weight) / ((Number(formData.height)/100) ** 2)).toFixed(2),
          bloodpressure: Number(formData.bloodpressure),
          diabetic: Number(formData.diabetic),
          children: Number(formData.children),
          smoker: Number(formData.smoker),
          region: Number(formData.region),
        }),
      })

      if (!response.ok) {
        throw new Error("Prediction failed")
      }

      const data = await response.json()
      setPrediction(data.prediction)
    } catch {
      setError("Failed to get prediction. Please try again.")
    } finally {
      setIsLoading(false)
    }
  }

  const isFormValid = formData.age  && formData.children && formData.smoker && formData.region && formData.gender && formData.bloodpressure && formData.diabetic

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-4">
            <button  className="rounded-full">
              <Link href="/" aria-label="Back to home">
                <ArrowLeft className="h-5 w-5" />
              </Link>
            </button>
            <div className="flex items-center gap-2">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
                <Brain className="h-5 w-5 text-primary-foreground" />
              </div>
              <span className="text-xl font-semibold tracking-tight">MedPredict</span>
            </div>
          </div>
          <button
            
            onClick={() => saveTheme()}
            className="rounded-full"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Main Content */}
      <main className="mx-auto max-w-4xl px-6 pb-16 pt-28">
        <div className="mb-10 text-center">
          <h1 className="mb-3 text-3xl font-bold tracking-tight md:text-4xl">
            Insurance Cost Prediction
          </h1>
          <p className="text-muted-foreground">
            Enter your details below to get an AI-powered insurance cost estimate.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {/* Form Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Calculator className="h-5 w-5 text-primary" />
                Your Information
              </CardTitle>
              <CardDescription>
                Fill in your details for an accurate prediction.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="age">Age</Label>
                    <Input
                      id="age"
                      type="number"
                      placeholder="e.g., 35"
                      min="0"
                      value={formData.age}
                      onChange={(e) => setFormData({ ...formData, age: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="weight">weight(Kg)</Label>
                    <Input
                      id="weight"
                      type="number"
                      placeholder="e.g., 82"
                      step="0.1"
                      min="0"
                      value={formData.weight}
                      onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="height">height(Cm)</Label>
                    <Input
                      id="height"
                      type="number"
                      placeholder="e.g., 178"
                      step="0.1"
                      min="0"
                      value={formData.height}
                      onChange={(e) => setFormData({ ...formData, height: e.target.value })}
                    />
                  </div>
                </div>
                

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="gender">Gender</Label>
                    <Select
                      value={formData.gender}
                      onValueChange={(value) => setFormData({ ...formData, gender: value })}
                    >
                      <SelectTrigger id="gender">
                        <SelectValue placeholder="Select gender" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">Female</SelectItem>
                        <SelectItem value="1">Male</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="children">Number of Children</Label>
                    <Input
                      id="children"
                      type="number"
                      placeholder="e.g., 2"
                      min="0"
                      value={formData.children}
                      onChange={(e) => setFormData({ ...formData, children: e.target.value })}
                    />
                  </div>
                </div>
                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="bloodpressure">Blood Pressure</Label>
                    <Input
                      id="bloodpressure"
                      type="number"
                      placeholder="e.g., 120"
                      min="0"
                      value={formData.bloodpressure}
                      onChange={(e) => setFormData({ ...formData, bloodpressure: e.target.value })}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="diabetic">Diabetic</Label>
                    <Select
                      value={formData.diabetic}
                      onValueChange={(value) => setFormData({ ...formData, diabetic: value })}
                    >
                      <SelectTrigger id="diabetic">
                        <SelectValue placeholder="Select diabetic status" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">No</SelectItem>
                        <SelectItem value="1">Yes</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  
                </div>

                <div className="grid gap-5 sm:grid-cols-2">
                  <div className="space-y-2">
                    <Label htmlFor="smoker">Smoker</Label>
                    <Select
                      value={formData.smoker}
                      onValueChange={(value) => setFormData({ ...formData, smoker: value })}
                    >
                      <SelectTrigger id="smoker">
                        <SelectValue placeholder="Select option" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="0">No</SelectItem>
                        <SelectItem value="1">Yes</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="region">Region</Label>
                    <Select
                      value={formData.region}
                      onValueChange={(value) => setFormData({ ...formData, region: value })}
                    >
                      <SelectTrigger id="region">
                        <SelectValue placeholder="Select region" />
                      </SelectTrigger>
                      <SelectContent>
                        {/* <SelectItem value="0">Northeast</SelectItem>
                        <SelectItem value="1">Northwest</SelectItem>
                        <SelectItem value="2">Southeast</SelectItem>*/}
                        {/* <SelectItem value="3">Southwest</SelectItem>  */}
                        <SelectItem value='4'>syria</SelectItem>
                        <SelectItem value='2'>lebanon</SelectItem>
                        <SelectItem value='1'>iraq</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <button
                  type="submit"
                  onClick={storeData}
                  className="w-full border-2 border-primary bg-primary text-primary-foreground rounded-lg px-4 py-2 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-300 "
                  disabled={!isFormValid || isLoading}
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                      Analyzing...
                    </>
                  ) : (
                    "Get Prediction"
                  )}
                </button>
              </form>
            </CardContent>
          </Card>
          {/* Result Card */}
          <Card className={prediction ? "border-primary/30 bg-primary/5" : ""}>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Brain className="h-5 w-5 text-primary" />
                AI Prediction
              </CardTitle>
              <CardDescription>
                Your estimated annual insurance cost.
              </CardDescription>
            </CardHeader>
            <CardContent className="flex flex-col items-center justify-center py-8">
              {isLoading ? (
                <div className="flex flex-col items-center gap-4">
                  <div className="relative h-20 w-20">
                    <div className="absolute inset-0 animate-ping rounded-full bg-primary/20" />
                    <div className="relative flex h-20 w-20 items-center justify-center rounded-full bg-primary/10">
                      <Brain className="h-10 w-10 animate-pulse text-primary" />
                    </div>
                  </div>
                  <p className="text-sm text-muted-foreground">AI is analyzing your data...</p>
                </div>
              ) : error ? (
                <div className="text-center">
                  <p className="text-sm text-destructive">{error}</p>
                </div>
              ) : prediction ? (
                <div className="text-center">
                  <p className="mb-2 text-sm font-medium text-muted-foreground">
                    Estimated Annual Cost
                  </p>
                  <p className="mb-4 text-5xl font-bold text-primary">
                    ${prediction.toLocaleString()}
                  </p>
                  <p className="text-sm text-muted-foreground">
                    This estimate is based on the information you provided.
                  </p>
                <Link href={`/dashboard/compare?formData = ${formData}`} className="flex justify-center items-center gap-4 mt-5 text-sm font-bold text-primary"><Scale /> compare with diffrent models</Link>
                </div>
              ) : (
                <div className="flex flex-col items-center gap-4 text-center">
                  <div className="flex h-20 w-20 items-center justify-center rounded-full bg-muted">
                    <Calculator className="h-10 w-10 text-muted-foreground" />
                  </div>
                  <div>
                    <p className="font-medium text-muted-foreground">No prediction yet</p>
                    <p className="text-sm text-muted-foreground">
                      Fill in the form to get your estimate.
                    </p>
                  </div>
                </div>
              )}
            </CardContent>
          </Card>
        </div>

        {/* Disclaimer */}
        <p className="mt-8 text-center text-xs text-muted-foreground">
          This prediction is for informational purposes only and should not be considered as a quote or guarantee of actual insurance costs.
        </p>
      </main>
    </div>
  )
}
