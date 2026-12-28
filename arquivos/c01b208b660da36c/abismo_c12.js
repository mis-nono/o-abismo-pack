// O Abismo · camada 12, Catedral de Plasma · o mesmo arquivo no servidor e nos jogadores.
StartupEvents.registry("item", event => {
  event.create("abismo:registro_solar").displayName("Registro Solar").texture("abismo:item/registro_solar").maxStackSize(1).rarity("rare")
  event.create("abismo:grimorio_do_eclipse").displayName("Grimório do Eclipse").texture("abismo:item/grimorio_do_eclipse").maxStackSize(1).rarity("epic").glow(true)
  event.create("abismo:vara_de_faisca").displayName("Vara de Faísca").texture("abismo:item/vara_de_faisca").maxStackSize(1)
  event.create("abismo:vara_de_broquel").displayName("Vara de Broquel").texture("abismo:item/vara_de_broquel").maxStackSize(1)
  event.create("abismo:vara_de_alento").displayName("Vara de Alento").texture("abismo:item/vara_de_alento").maxStackSize(1)
})
