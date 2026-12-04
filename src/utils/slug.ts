// "Poke-RL: Pokémon Battle AI" -> "poke-rl-pokemon-battle-ai", used for project case-study links.
export const slugify = (text: string) =>
  text
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
