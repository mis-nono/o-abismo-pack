// O Abismo, camada 15 (Cemitério dos Colossos) | cadastro idêntico no servidor e nos clientes.
StartupEvents.registry("block", event => {
  event.create("abismo:aurita_colossal").displayName("Aurita colossal · C15").parentModel("abismo:block/mineral_15").hardness(5.9).resistance(6).lightLevel(0.2).requiresTool().tagBlock("minecraft:mineable/pickaxe").tagBlock("minecraft:needs_iron_tool")
})
StartupEvents.registry("item", event => {
  event.create("abismo:aurita_colossal_bruto").displayName("Aurita colossal bruta").texture("abismo:item/aurita_colossal_bruto")
  event.create("abismo:aurita_colossal_po").displayName("Pó de aurita colossal").texture("abismo:item/aurita_colossal_po")
  event.create("abismo:aurita_colossal_barra").displayName("Barra de aurita colossal").texture("abismo:item/aurita_colossal_barra")
  event.create("abismo:placa_de_aurita").displayName("Placa de aurita").texture("abismo:item/placa_de_aurita")
  event.create("abismo:blindagem_colossal").displayName("Blindagem colossal").texture("abismo:item/blindagem_colossal").maxStackSize(1).rarity("rare")
  event.create("abismo:ruina_dos_deuses").displayName("Ruína dos Deuses").maxStackSize(1).rarity("epic").modelGenerator(m => {
    m.parent("minecraft:item/handheld")
    m.texture("layer0", "abismo:item/ruina_dos_deuses")
  })
})
