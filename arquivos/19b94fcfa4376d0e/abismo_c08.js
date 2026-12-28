// O Abismo 0.28.0 | camada 8, Fundição de Basalto | igual no servidor e nos jogadores.
StartupEvents.registry("item", event => {
  // A relíquia da camada: fica com a pessoa e abre os dois acessos.
  event.create("abismo:cadinho_do_fundidor").displayName("Cadinho do Fundidor").texture("abismo:item/cadinho_do_fundidor").maxStackSize(1).rarity("rare")
  // O prêmio da Bigorna do Primeiro Rei. O efeito da pancada é do abismo_nucleo.
  event.create("abismo:martelo_sismico", "sword").displayName("Martelo Sísmico").texture("abismo:item/martelo_sismico").parentModel("minecraft:item/handheld").tier("netherite").attackDamageBaseline(7).speedBaseline(-3.2).rarity("epic").fireResistant(true)
})
