// O Abismo, camada 14 (Cidade Invertida): cadastro idêntico no servidor e nos clientes.
StartupEvents.registry("block", event => {
  event.create("abismo:gravitita_verde").displayName("Gravitita verde · C14").parentModel("abismo:block/mineral_14").hardness(5.8).resistance(6).lightLevel(0.2).requiresTool().tagBlock("minecraft:mineable/pickaxe").tagBlock("minecraft:needs_iron_tool")
})
StartupEvents.registry("item", event => {
  event.create("abismo:gravitita_verde_bruto").displayName("Gravitita verde bruta").texture("abismo:item/gravitita_verde_bruto")
  event.create("abismo:gravitita_verde_po").displayName("Pó de gravitita verde").texture("abismo:item/gravitita_verde_po")
  event.create("abismo:gravitita_verde_barra").displayName("Barra de gravitita verde").texture("abismo:item/gravitita_verde_barra")
  event.create("abismo:estabilizador").displayName("Estabilizador de carga").texture("abismo:item/estabilizador")
  event.create("abismo:encomenda").displayName("Encomenda").texture("abismo:item/encomenda").maxStackSize(1)
  event.create("abismo:ampulheta_gravitacional").displayName("Ampulheta Gravitacional").texture("abismo:item/ampulheta_gravitacional").maxStackSize(1).rarity("epic")
})
