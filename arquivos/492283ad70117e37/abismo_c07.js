// O Abismo 0.28.0 | camada 7, Docas Afogadas: relíquia, peça do miniboss, disparador emprestado e o prêmio do segredo. Igual no servidor e nos clientes.
StartupEvents.registry("item", event => {
  event.create("abismo:barometro_das_mares").displayName("Barômetro das Marés").texture("abismo:item/barometro_das_mares").maxStackSize(1).rarity("rare")
  event.create("abismo:agulha_de_mare").displayName("Agulha de maré").texture("abismo:item/agulha_de_mare").maxStackSize(16).rarity("uncommon")
  event.create("abismo:disparador_naval").displayName("Disparador naval").parentModel("minecraft:item/handheld").texture("abismo:item/disparador_naval").maxStackSize(1)
  event.create("abismo:medalhao_das_mares").displayName("Medalhão das Marés").texture("abismo:item/medalhao_das_mares").maxStackSize(1).rarity("epic")
})
