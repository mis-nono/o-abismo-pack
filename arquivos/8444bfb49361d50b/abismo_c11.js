// O Abismo · camada 11, Salinas dos Espelhos | cadastro idêntico no servidor e nos clientes.
StartupEvents.registry("block", event => {
  event.create("abismo:sal_prismatico").displayName("Sal prismático · C11").parentModel("abismo:block/sal_prismatico").hardness(5.2).resistance(6).lightLevel(0.2).requiresTool().tagBlock("minecraft:mineable/pickaxe").tagBlock("minecraft:needs_iron_tool")
  event.create("abismo:rocha_salina").displayName("Rocha salina").parentModel("abismo:block/rocha_salina").hardness(2.4).resistance(5).requiresTool().soundType("calcite").tagBlock("minecraft:mineable/pickaxe")
  event.create("abismo:sal_rosa").displayName("Sal-gema rosa").parentModel("abismo:block/sal_rosa").hardness(1.8).resistance(3).requiresTool().soundType("calcite").tagBlock("minecraft:mineable/pickaxe")
})
StartupEvents.registry("item", event => {
  event.create("abismo:sal_prismatico_bruto").displayName("Sal prismático bruto").texture("abismo:item/sal_prismatico_bruto")
  event.create("abismo:sal_prismatico_po").displayName("Sal prismático lavado").texture("abismo:item/sal_prismatico_po")
  event.create("abismo:placa_de_sal").displayName("Placa de sal").texture("abismo:item/placa_de_sal")
  event.create("abismo:sal_prismatico_gema").displayName("Óptica de sal prismático").texture("abismo:item/sal_prismatico_gema")
  event.create("abismo:prisma_das_salinas").displayName("Prisma das Salinas").texture("abismo:item/prisma_das_salinas").maxStackSize(1).rarity("rare")
  event.create("abismo:espelho_da_duplicidade").displayName("Espelho da Duplicidade").texture("abismo:item/espelho_da_duplicidade").maxStackSize(1).rarity("epic")
  // só existe emprestada, dentro da prova 11.2
  event.create("abismo:lente_de_sal").displayName("Lente de sal").texture("abismo:item/lente_de_sal").maxStackSize(1)
})
