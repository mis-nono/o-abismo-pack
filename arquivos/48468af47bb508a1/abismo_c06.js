// O Abismo · 0.28.0 · camada 6, Pedreira dos Fósseis. Igual no servidor e nos jogadores.
StartupEvents.registry("item", event => {
  // Posta na balança uma vez, abre os acessos de Anúbis e de Serket.
  event.create("abismo:pluma_do_juizo").displayName("Pluma do Juízo").maxStackSize(1).rarity("uncommon").texture("abismo:item/pluma_do_juizo")
})
