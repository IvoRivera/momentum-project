import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const ANIMALS_ES = ['Carpincho', 'Ajolote', 'Mapache', 'Pato', 'Gato', 'Perro', 'Llama', 'Dino', 'Capibara', 'Zorro', 'Oso', 'Koala'];
const ADJECTIVES_ES = ['Gritón', 'Elegante', 'Ansioso', 'Enojado', 'Relajado', 'Loco', 'Serio', 'Programador', 'Zen', 'Veloz', 'Atento'];

const ANIMALS_EN = ['Capybara', 'Axolotl', 'Raccoon', 'Duck', 'Cat', 'Dog', 'Llama', 'Dino', 'Fox', 'Bear', 'Koala', 'Otter'];
const ADJECTIVES_EN = ['Screaming', 'Fancy', 'Anxious', 'Angry', 'Chill', 'Wild', 'Serious', 'Coder', 'Steady', 'Silent', 'Focused'];

const generateName = () => {
  const isSpanish = Math.random() > 0.5;
  const animalIdx = Math.floor(Math.random() * ANIMALS_ES.length);
  const adjIdx = Math.floor(Math.random() * ADJECTIVES_ES.length);

  if (isSpanish) {
    return `${ANIMALS_ES[animalIdx]} ${ADJECTIVES_ES[adjIdx]}`;
  }
  return `${ADJECTIVES_EN[adjIdx]} ${ANIMALS_EN[animalIdx]}`;
};

const supabase = createClient(
  Deno.env.get("SUPABASE_URL") ?? "",
  Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? ""
);

Deno.serve(async (req: Request) => {
  try {
    // 1. Get real presence
    const { count: realCount } = await supabase
      .from("sessions")
      .select("*", { count: "exact", head: true })
      .eq("status", "active");

    const totalReal = realCount ?? 0;
    const { data: bots } = await supabase.from("active_bots").select("*");
    const currentBots = bots ?? [];

    // 2. Logic: target between 3 and 5 focusers total (bots + real)
    let targetBotCount = Math.max(0, 5 - totalReal);
    
    // 3. Update existing bots organically
    for (const bot of currentBots) {
      const rand = Math.random();
      let newStatus = bot.status;
      let newElapsed = bot.elapsed_seconds;

      if (bot.status === 'active') {
        newElapsed += 60;
        // 5% chance to take a break
        if (rand < 0.05 && newElapsed > 600) {
          newStatus = 'paused';
        }
      } else if (bot.status === 'paused') {
        // 20% chance to resume, 10% chance to finish session
        if (rand < 0.20) {
          newStatus = 'active';
        } else if (rand < 0.30) {
          await supabase.from("active_bots").delete().eq("id", bot.id);
          continue;
        }
      }

      await supabase
        .from("active_bots")
        .update({ 
          elapsed_seconds: newElapsed,
          status: newStatus,
          last_heartbeat: new Date().toISOString()
        })
        .eq("id", bot.id);
    }

    // 4. Handle bot population
    if (currentBots.length < targetBotCount) {
      // Add new bots
      const diff = targetBotCount - currentBots.length;
      for (let i = 0; i < diff; i++) {
        const alias = generateName();
        await supabase
          .from("active_bots")
          .insert({ 
            alias, 
            elapsed_seconds: Math.floor(Math.random() * 60),
            status: 'active'
          });
      }
    } else if (currentBots.length > targetBotCount) {
      // Delete excess bots immediately to respect limits
      const toDelete = currentBots
        .slice(0, currentBots.length - targetBotCount)
        .map(b => b.id);
      
      if (toDelete.length > 0) {
        await supabase.from("active_bots").delete().in("id", toDelete);
      }
    }

    return new Response(JSON.stringify({ 
      success: true, 
      realCount: totalReal, 
      botCount: currentBots.length 
    }));
  } catch (err: any) {
    return new Response(JSON.stringify({ error: err.message }), { status: 500 });
  }
});
