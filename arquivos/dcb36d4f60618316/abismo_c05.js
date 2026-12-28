// O Abismo 0.28.0, camada 5 (Garganta das Caldeiras). Igual no servidor e nos jogadores.
StartupEvents.registry("item", event => {
  event.create("abismo:valvula_mestra").displayName("Válvula-mestra").texture("abismo:item/valvula_mestra").maxStackSize(1).rarity("rare")
  event.create("abismo:junta_de_alivio").displayName("Junta de alívio").texture("abismo:item/junta_de_alivio").maxStackSize(16)
  event.create("abismo:talher_do_gourmet").displayName("Talher do Gourmet").texture("abismo:item/talher_do_gourmet").maxStackSize(1).rarity("epic")
})
