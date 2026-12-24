// One AudioContext for every synthesized sound on the page.
// It is created on first use and closed once every player is disposed.

type AudioContextCtor = typeof AudioContext;

let context: AudioContext | null = null;
let master: GainNode | null = null;
let users = 0;

/** Registers a sound player. Call the returned function when the player is disposed; the context closes after the last one. */
export function retainAudioContext() {
  users++;
  let released = false;
  return () => {
    if (released) return;
    released = true;
    users--;
    if (users === 0 && context) {
      void context.close();
      context = null;
      master = null;
    }
  };
}

/** The shared context, created on first call and resumed if suspended. Null during SSR and in browsers without Web Audio. */
export function getAudioContext(): AudioContext | null {
  if (!context) {
    if (typeof window === "undefined") return null;
    const Ctor =
      window.AudioContext ??
      (window as unknown as { webkitAudioContext?: AudioContextCtor })
        .webkitAudioContext;
    if (!Ctor) return null;
    context = new Ctor();
  }
  if (context.state === "suspended")
    void context.resume().catch(() => undefined);
  return context;
}

const gains = new WeakMap<BaseAudioContext, Map<string, GainNode>>();

/** A player's own level, made once per context and routed to the speakers. */
export function playerGain(
  ctx: AudioContext,
  key: string,
  level: number,
): GainNode {
  let byKey = gains.get(ctx);
  if (!byKey) {
    byKey = new Map();
    gains.set(ctx, byKey);
  }
  let gain = byKey.get(key);
  if (!gain) {
    if (master?.context !== ctx) {
      master = ctx.createGain();
      master.connect(ctx.destination);
    }
    gain = ctx.createGain();
    gain.gain.value = level;
    gain.connect(master);
    byKey.set(key, gain);
  }
  return gain;
}
