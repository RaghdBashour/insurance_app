"use client"

import { useState, useEffect } from "react"
import Link from "next/link"
// import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/card"
import { Moon, Sun, ArrowRight, Brain, Shield, Zap, TrendingUp, CheckCircle } from "lucide-react"

export default function LandingPage() {
  const [isDark, setIsDark] = useState(false)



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

const saveTheme = ()=>{
  setIsDark(!isDark)
  window.localStorage.setItem("dark", (!isDark).toString())
}


  return (
    <div className="min-h-screen bg-background text-foreground transition-colors duration-300">
      {/* Header */}
      <header className="fixed top-0 left-0 right-0 z-50 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-4">
          <div className="flex items-center gap-2">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary">
              <Brain className="h-5 w-5 text-primary-foreground" />
            </div>
            <span className="text-xl font-semibold tracking-tight">MedPredict</span>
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

      {/* Hero Section */}
      <main className="pt-24">
        <section className="mx-auto max-w-7xl px-6 py-20 md:py-32">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-sm font-medium text-primary">
              <Zap className="h-4 w-4" />
              AI-Powered Insurance Predictions
            </div>
            <h1 className="mb-6 text-4xl font-bold leading-tight tracking-tight text-balance md:text-6xl">
              Predict Your Medical Insurance Costs with AI
            </h1>
            <p className="mb-10 text-lg leading-relaxed text-muted-foreground text-pretty md:text-xl">
              Get instant, accurate insurance cost predictions powered by advanced machine learning. 
              Make informed decisions about your healthcare coverage in seconds.
            </p>
            <div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <button   className="gap-2 px-8 text-base border-2 border-primary bg-primary text-primary-foreground rounded-lg px-4 py-2 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-300 ">
                <Link className="flex justify-center items-center gap-2" href="/dashboard">
                  Get Started
                  <ArrowRight className="h-4 w-4" />
                </Link>
              </button>
            </div>
          </div>
        </section>

        {/* Features Section */}
        <section className="border-t border-border bg-muted/30 py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                Why Choose MedPredict?
              </h2>
              <p className="mx-auto max-w-2xl text-muted-foreground">
                Our AI model analyzes multiple factors to deliver precise insurance predictions tailored to your unique profile.
              </p>
            </div>
            <div className="grid gap-6 md:grid-cols-3">
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Brain className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold">Smart Analysis</h3>
                  <p className="leading-relaxed text-muted-foreground">
                    Advanced machine learning algorithms analyze your health data, lifestyle, and demographics for accurate predictions.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-accent/10">
                    <Zap className="h-6 w-6 text-accent" />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold">Instant Results</h3>
                  <p className="leading-relaxed text-muted-foreground">
                    Get your insurance cost prediction in seconds, not days. Our AI processes your information in real-time.
                  </p>
                </CardContent>
              </Card>
              <Card className="border-border/50 bg-card/50 backdrop-blur-sm">
                <CardContent className="p-8">
                  <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-primary/10">
                    <Shield className="h-6 w-6 text-primary" />
                  </div>
                  <h3 className="mb-3 text-xl font-semibold">Privacy First</h3>
                  <p className="leading-relaxed text-muted-foreground">
                    Your health data is encrypted and never stored. We prioritize your privacy and data security above all.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        {/* How It Works Section */}
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6">
            <div className="mb-16 text-center">
              <h2 className="mb-4 text-3xl font-bold tracking-tight md:text-4xl">
                How It Works
              </h2>
              <p className="mx-auto max-w-2xl text-muted-foreground">
                Three simple steps to get your personalized insurance prediction.
              </p>
            </div>
            <div className="grid gap-8 md:grid-cols-3">
              <div className="relative text-center">
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                  1
                </div>
                <h3 className="mb-3 text-lg font-semibold">Enter Your Details</h3>
                <p className="text-muted-foreground">
                  Provide basic information like age, BMI, smoking status, and region.
                </p>
              </div>
              <div className="relative text-center">
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                  2
                </div>
                <h3 className="mb-3 text-lg font-semibold">AI Analysis</h3>
                <p className="text-muted-foreground">
                  Our model processes your data using advanced predictive algorithms.
                </p>
              </div>
              <div className="relative text-center">
                <div className="mx-auto mb-6 flex h-14 w-14 items-center justify-center rounded-full bg-primary text-2xl font-bold text-primary-foreground">
                  3
                </div>
                <h3 className="mb-3 text-lg font-semibold">Get Your Prediction</h3>
                <p className="text-muted-foreground">
                  Receive an instant, accurate estimate of your insurance costs.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Stats Section */}
        <section className="border-t border-border bg-muted/30 py-16">
          <div className="mx-auto max-w-7xl px-6">
            <div className="grid gap-8 text-center md:grid-cols-4">
              <div>
                <div className="mb-2 text-4xl font-bold text-primary">95%</div>
                <div className="text-sm text-muted-foreground">Prediction Accuracy</div>
              </div>
              <div>
                <div className="mb-2 text-4xl font-bold text-primary">{"<"}2s</div>
                <div className="text-sm text-muted-foreground">Response Time</div>
              </div>
              <div>
                <div className="mb-2 text-4xl font-bold text-primary">50K+</div>
                <div className="text-sm text-muted-foreground">Predictions Made</div>
              </div>
              <div>
                <div className="mb-2 text-4xl font-bold text-primary">100%</div>
                <div className="text-sm text-muted-foreground">Data Privacy</div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 md:py-28">
          <div className="mx-auto max-w-7xl px-6">
            <Card className="border-primary/20 bg-primary/5">
              <CardContent className="flex flex-col items-center gap-6 p-10 text-center md:p-16">
                <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-primary">
                  <TrendingUp className="h-8 w-8 text-primary-foreground" />
                </div>
                <h2 className="text-3xl font-bold tracking-tight md:text-4xl">
                  Ready to Predict Your Insurance Costs?
                </h2>
                <p className="max-w-xl text-muted-foreground">
                  Join thousands of users who have already discovered their insurance predictions with MedPredict AI.
                </p>
                <div className="flex flex-col gap-3 sm:flex-row">
                  <button  className="gap-2 px-8 border-2 border-primary bg-primary text-primary-foreground rounded-lg px-4 py-2 flex items-center justify-center disabled:opacity-50 disabled:cursor-not-allowed transition-colors duration-300 ">
                    <Link className="flex justify-center items-center gap-2" href="/dashboard">
                      Get Started Now
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </button>
                </div>
                <div className="mt-4 flex flex-wrap items-center justify-center gap-4 text-sm text-muted-foreground">
                  <span className="flex items-center gap-1.5">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    No credit card required
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Free to use
                  </span>
                  <span className="flex items-center gap-1.5">
                    <CheckCircle className="h-4 w-4 text-primary" />
                    Instant results
                  </span>
                </div>
              </CardContent>
            </Card>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t border-border py-8">
        <div className="mx-auto max-w-7xl px-6 text-center text-sm text-muted-foreground">
          <p>&copy; {new Date().getFullYear()} MedPredict AI. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
