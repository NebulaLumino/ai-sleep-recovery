import { NextRequest, NextResponse } from "next/server";
import OpenAI from "openai";

export async function POST(req: NextRequest) {
  try {
    const { trainingLoad, sleepHours, sleepQuality, wakeTime, bedTime, recoveryGoals, age, sport } = await req.json();

    const openai = new OpenAI({
      apiKey: process.env.OPENAI_API_KEY,
      baseURL: "https://api.deepseek.com/v1",
    });

    const systemPrompt = "You are an expert sports sleep scientist and athletic recovery specialist. Provide evidence-based sleep optimization and recovery protocols for athletes.";

    const userPrompt = `Create a comprehensive sleep optimization and athletic recovery protocol based on:

- Age: ${age || "Not specified"}
- Primary Sport: ${sport || "Not specified"}
- Weekly Training Load: ${trainingLoad || "Not specified"}
- Current Sleep Duration: ${sleepHours || "Not specified"}
- Sleep Quality: ${sleepQuality}
- Current Wake Time: ${wakeTime || "Not specified"}
- Current Bedtime: ${bedTime || "Not specified"}
- Recovery Goals: ${recoveryGoals || "Not specified"}

Please provide:

1. **Sleep Needs Assessment** — Recommended sleep duration for an athlete with this training load (note: athletes typically need more than sedentary individuals).
2. **Circadian Rhythm Optimization** — Ideal bedtime and wake time based on current schedule, and how to shift if needed.
3. **Pre-Sleep Bedtime Routine** — Step-by-step 60-90 minute wind-down protocol to maximize sleep quality.
4. **Sleep Environment Checklist** — Temperature, light, sound, and bedding recommendations.
5. **Post-Training Recovery Timing** — When to schedule training relative to sleep and when to avoid intense training before bed.
6. **Nutrition for Sleep** — Foods/supplements that support sleep (e.g., tart cherry, magnesium, casein) and timing of last meal.
7. **Nap Strategy** — If applicable, optimal nap timing and duration based on training schedule.
8. **Recovery Supplement Overview** — Evidence-based supplements that support sleep and recovery (e.g., magnesium glycinate, tart cherry extract, omega-3).
9. **Sleep Tracking & Biomarkers** — What to monitor (HRV, RHR, sleep stages) to assess recovery.
10. **Gradual Improvement Plan** — How to incrementally extend sleep duration if currently sleep-deprived.

Format with clear headers and actionable steps. Be specific with timings and recommendations.`;

    const completion = await openai.chat.completions.create({
      model: "deepseek-chat",
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
      temperature: 0.7,
      max_tokens: 3000,
    });

    const output = completion.choices[0]?.message?.content || "No response generated.";

    return NextResponse.json({ output });
  } catch (error: any) {
    console.error("DeepSeek API error:", error?.message || error);
    return NextResponse.json(
      { error: "Failed to generate sleep protocol. Please try again." },
      { status: 500 }
    );
  }
}
