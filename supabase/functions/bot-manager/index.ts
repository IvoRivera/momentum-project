import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const ADJECTIVES = ["Combatiente", "Enfocado", "Supremo", "Silencioso", "Veloz", "Zen", "Productivo", "Curioso", "Atento"];
const ANIMALS = ["Capybara", "Duck", "Awawa", "Awebo", "Racoon", "Pato", "Carpincho", "Zorro", "Gato"];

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

    // 2. Logic: target between 1 and 3 focusers total (bots + real)
    // If real users > 3, we don't need bots.
    let targetBotCount = Math.max(0, 3 - totalReal);
    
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
        const alias = `${ADJECTIVES[Math.floor(Math.random() * ADJECTIVES.length)]} ${ANIMALS[Math.floor(Math.random() * ANIMALS.length)]}`;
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
