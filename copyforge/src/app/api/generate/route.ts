import { NextResponse } from "next/server";
import { getServerSession } from "next-auth";
import { authOptions } from "@/lib/auth";
import { prisma } from "@/lib/prisma";
import { plans } from "@/lib/config";
import { copyTemplates } from "@/lib/config";
import OpenAI from "openai";

function getOpenAI() {
  return new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
}

export async function POST(req: Request) {
  try {
    const session = await getServerSession(authOptions);

    if (!session?.user) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const userId = (session.user as { id: string }).id;
    const user = await prisma.user.findUnique({ where: { id: userId } });

    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    // Check if generation count should reset (monthly)
    const now = new Date();
    const resetAt = new Date(user.generationsResetAt);
    const monthsSinceReset =
      (now.getFullYear() - resetAt.getFullYear()) * 12 +
      (now.getMonth() - resetAt.getMonth());

    if (monthsSinceReset >= 1) {
      await prisma.user.update({
        where: { id: userId },
        data: { generationsUsed: 0, generationsResetAt: now },
      });
      user.generationsUsed = 0;
    }

    // Check generation limits
    const plan = plans[user.plan as keyof typeof plans] || plans.free;
    if (plan.generations !== -1 && user.generationsUsed >= plan.generations) {
      return NextResponse.json(
        {
          error: "Generation limit reached",
          message: `You've used all ${plan.generations} generations this month. Upgrade your plan for more.`,
          upgradeRequired: true,
        },
        { status: 429 }
      );
    }

    const { templateId, inputs } = await req.json();

    const template = copyTemplates.find((t) => t.id === templateId);
    if (!template) {
      return NextResponse.json(
        { error: "Template not found" },
        { status: 400 }
      );
    }

    const prompt = template.prompt(inputs);

    const openai = getOpenAI();
    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content:
            "You are an expert marketing copywriter with 20+ years of experience. You specialize in conversion-focused copy using proven frameworks (AIDA, PAS, BAB). Your copy is clear, compelling, and drives action. Always provide structured, ready-to-use output. Format with clear sections and labels using markdown.",
        },
        {
          role: "user",
          content: prompt,
        },
      ],
      temperature: 0.8,
      max_tokens: 2000,
    });

    const output = completion.choices[0]?.message?.content || "";

    // Save generation and increment count
    await prisma.$transaction([
      prisma.generation.create({
        data: {
          userId,
          templateId,
          inputs,
          output,
        },
      }),
      prisma.user.update({
        where: { id: userId },
        data: { generationsUsed: { increment: 1 } },
      }),
    ]);

    return NextResponse.json({
      output,
      generationsUsed: user.generationsUsed + 1,
      generationsLimit: plan.generations,
    });
  } catch (error) {
    console.error("Generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate copy" },
      { status: 500 }
    );
  }
}
