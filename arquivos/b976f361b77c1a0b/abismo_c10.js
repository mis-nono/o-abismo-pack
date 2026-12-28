// Camada 10, Mar das Tempestades: minério, materiais, peça, relíquia e artefato. Igual no servidor e nos jogadores.
StartupEvents.registry("block", event => {
  // o saque está em data/abismo/loot_table/blocks/fulgarita.json: pedra bruta, ou o bloco com Toque Suave
  event.create("abismo:fulgarita").displayName("Fulgarita na ardósia · C10").parentModel("abismo:block/fulgarita").soundType("deepslate").hardness(5.2).resistance(6).lightLevel(0.2).requiresTool().noDrops().tagBlock("minecraft:mineable/pickaxe").tagBlock("minecraft:needs_iron_tool")
})
StartupEvents.registry("item", event => {
  event.create("abismo:fulgarita_bruto").displayName("Fulgarita bruta").texture("abismo:item/fulgarita_bruto")
  event.create("abismo:fulgarita_po").displayName("Pó de fulgarita").texture("abismo:item/fulgarita_po")
  event.create("abismo:fulgarita_barra").displayName("Barra de fulgarita").texture("abismo:item/fulgarita_barra")
  event.create("abismo:condutor").displayName("Condutor de fulgarita").texture("abismo:item/condutor")
  event.create("abismo:diapasao_da_tempestade").displayName("Diapasão da Tempestade").maxStackSize(1).rarity("rare").modelGenerator(m => {
    m.parent("minecraft:item/generated")
    m.texture("layer0", "abismo:item/diapasao_dormente")
    // custom_model_data 1 = diapasão desperto (o arco entre as hastes)
    m.override("abismo:item/diapasao_desperto", o => o.predicate("minecraft:custom_model_data", 1))
  })
  event.create("abismo:tridente_da_tempestade", "sword").displayName("Tridente da Tempestade").tier("netherite").texture("abismo:item/tridente_da_tempestade").rarity("epic").fireResistant()
})
