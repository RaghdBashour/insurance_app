"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
import { Moon, Sun, ArrowLeft, TrendingUp, DollarSign, Loader2, AlertCircle } from "lucide-react"
import { formdata } from "@/types/formdata"

interface ModelResult {
  name: string
  result: number
  description: string
  score: number
}


export default function ComparePage() {
  const [isDark, setIsDark] = useState(false)
  const [models, setModels] = useState<ModelResult[]>([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState<string | null>(null)
  // const inputData: formdata = {
    // age: "30",
    // gender:'1',
    // bmi:'25.0',
    // bloodpressure:'120',
    // diabetic:'0',
    // children:'0',
    // smoker:'0',
    // region:'1'
  // }

  useEffect(() => {
    const isDark = document.documentElement.classList.contains("dark")
    setIsDark(isDark)
    
  }, [])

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
  }, [isDark])

  useEffect(() => {
    async function fetchModels() {
      try {
        setLoading(true)
    const inputData:formdata = window.localStorage.getItem('formInput')?JSON.parse(window.localStorage.getItem('formInput') as string):{
    age: "30",
    gender:'1',
    bmi:'25.0',
    bloodpressure:'120',
    diabetic:'0',
    children:'0',
    smoker:'0',
    region:'1'

  }
        setError(null)
        const response= await fetch(`${process.env.NEXT_PUBLIC_API}/compare` , {
          method:'POST',
          headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          age: Number(inputData.age),
          gender: Number(inputData.gender),
          bmi : (Number(inputData.weight) / ((Number(inputData.height)/100) ** 2)).toFixed(2),
          bloodpressure: Number(inputData.bloodpressure),
          diabetic: Number(inputData.diabetic),
          children: Number(inputData.children),
          smoker: Number(inputData.smoker),
          region: Number(inputData.region),
        })
        })
        if (!response.ok) {
          throw new Error("Failed to fetch model comparison data")
        }
        const data = await response.json()
        setModels(data.results) // Assuming the API returns an array of model results
      } catch (err) {
        setError(err instanceof Error ? err.message : "An error occurred")
      } finally {
        setLoading(false)
      }
    }

    fetchModels()
  }, [])

  const bestAccuracy = models.length > 0 ? Math.max(...models.map(m => m.score)) : 0
  const lowestPrediction = models.length > 0 ? Math.min(...models.map(m => m.result)) : 0

  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      <header className="sticky top-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
          <Link
            href="/dashboard"
            className="flex items-center gap-2 text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-5 w-5" />
            <span className="font-medium">Back to Dashboard</span>
          </Link>

          <div className="flex items-center gap-4">
            <span className="text-xl font-bold tracking-tight">
              <span className="text-primary">Med</span>Predict
            </span>
          </div>

          <button
            onClick={() => saveTheme()}
            className="rounded-full p-2.5 transition-colors hover:bg-muted"
            aria-label="Toggle dark mode"
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-12">
        <div className="mb-10 text-center">
          <h1 className="mb-3 text-3xl font-bold tracking-tight sm:text-4xl">
            Model Comparison
          </h1>
          <p className="mx-auto max-w-2xl text-muted-foreground">
            Compare prediction results and accuracy across different machine learning models
          </p>
        </div>

        {loading && (
          <div className="flex flex-col items-center justify-center py-20">
            <Loader2 className="h-10 w-10 animate-spin text-primary" />
            <p className="mt-4 text-muted-foreground">Loading model data...</p>
          </div>
        )}

        {error && (
          <div className="mx-auto max-w-md rounded-xl border border-destructive/30 bg-destructive/10 p-6 text-center">
            <AlertCircle className="mx-auto h-10 w-10 text-destructive" />
            <h3 className="mt-4 font-semibold text-destructive">Error Loading Data</h3>
            <p className="mt-2 text-sm text-muted-foreground">{error}</p>
            <button
              onClick={() => window.location.reload()}
              className="mt-4 rounded-lg bg-primary px-4 py-2 text-sm font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Try Again
            </button>
          </div>
        )}

        {!loading && !error && models.length === 0 && (
          <div className="mx-auto max-w-md rounded-xl border border-border bg-card p-6 text-center">
            <AlertCircle className="mx-auto h-10 w-10 text-muted-foreground" />
            <h3 className="mt-4 font-semibold">No Models Available</h3>
            <p className="mt-2 text-sm text-muted-foreground">
              No model comparison data is available at this time.
            </p>
          </div>
        )}

        {!loading && !error && models.length > 0 && (
          <>
            <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {models.map((model, index) => (
                <div
                  key={index}
                  className={`relative overflow-hidden rounded-2xl border bg-card p-6 transition-all hover:shadow-lg ${
                    model.score === bestAccuracy
                      ? "border-primary ring-2 ring-primary/20"
                      : "border-border"
                  }`}
                >
                  {model.score === bestAccuracy && (
                    <div className="absolute right-4 top-4 rounded-full bg-primary px-3 py-1 text-xs font-semibold text-primary-foreground">
                      Best Accuracy
                    </div>
                  )}
                  {model.result === lowestPrediction && model.score !== bestAccuracy && (
                    <div className="absolute right-4 top-4 rounded-full bg-accent px-3 py-1 text-xs font-semibold text-accent-foreground">
                      Lowest Cost
                    </div>
                  )}

                  <div className="mb-6">
                    <span className="text-xs font-medium uppercase tracking-wider text-muted-foreground">
                      Model {index + 1}
                    </span>
                    <h3 className="mt-1 text-xl font-bold">{model.description}</h3>
                  </div>

                  <div className="space-y-5">
                    <div className="flex items-start gap-4">
                      <div className="rounded-lg bg-primary/10 p-2.5">
                        <DollarSign className="h-5 w-5 text-primary" />
                      </div>
                      <div>
                        <p className="text-sm text-muted-foreground">Predicted Cost</p>
                        <p className="text-2xl font-bold">
                          ${model.result.toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </p>
                      </div>
                    </div>

                    <div className="flex items-start gap-4">
                      <div className="rounded-lg bg-accent/10 p-2.5">
                        <TrendingUp className="h-5 w-5 text-accent" />
                      </div>
                      <div className="flex-1">
                        <p className="text-sm text-muted-foreground">Accuracy</p>
                        <p className="text-2xl font-bold">{model.score.toFixed(1)}%</p>
                        <div className="mt-2 h-2 w-full overflow-hidden rounded-full bg-muted">
                          <div
                            className="h-full rounded-full bg-accent transition-all duration-500"
                            style={{ width: `${model.score}%` }}
                          />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-12 overflow-hidden rounded-2xl border border-border bg-card">
              <div className="border-b border-border bg-muted/50 px-6 py-4">
                <h2 className="text-lg font-semibold">Detailed Comparison</h2>
              </div>
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead>
                    <tr className="border-b border-border bg-muted/30">
                      <th className="px-6 py-4 text-left text-sm font-semibold">Model Name</th>
                      <th className="px-6 py-4 text-right text-sm font-semibold">Prediction ($)</th>
                      <th className="px-6 py-4 text-right text-sm font-semibold">Accuracy (%)</th>
                      <th className="px-6 py-4 text-center text-sm font-semibold">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    {models.map((model) => (
                      <tr
                        key={model.description}
                        className="border-b border-border transition-colors last:border-0 hover:bg-muted/20"
                      >
                        <td className="px-6 py-4 font-medium">{model.description}</td>
                        <td className="px-6 py-4 text-right tabular-nums">
                          ${model.result.toLocaleString("en-US", {
                            minimumFractionDigits: 2,
                            maximumFractionDigits: 2,
                          })}
                        </td>
                        <td className="px-6 py-4 text-right tabular-nums">
                          {model.score.toFixed(2)}%
                        </td>
                        <td className="px-6 py-4 text-center">
                          {model.score === bestAccuracy ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
                              <span className="h-1.5 w-1.5 rounded-full bg-primary" />
                              Best
                            </span>
                          ) : model.result === lowestPrediction ? (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent">
                              <span className="h-1.5 w-1.5 rounded-full bg-accent" />
                              Lowest
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-medium text-muted-foreground">
                              <span className="h-1.5 w-1.5 rounded-full bg-muted-foreground" />
                              Normal
                            </span>
                          )}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}
      </main>

      <footer className="border-t border-border py-8">
        <div className="mx-auto max-w-6xl px-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} MedPredict AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
