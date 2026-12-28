// O Abismo 0.28.0 | camada 9, Usina Silenciosa | cadastro idêntico no servidor e nos clientes.
StartupEvents.registry("item", event => {
  event.create("abismo:rele_silencioso").displayName("Relé Silencioso").texture("abismo:item/rele_silencioso").maxStackSize(1).rarity("rare").tooltip("Abre os acessos da linha de montagem e do hangar.")
  event.create("abismo:capacitor_de_emergencia").displayName("Capacitor de Emergência").texture("abismo:item/capacitor_de_emergencia").maxStackSize(1).rarity("epic").fireResistant(true).tooltip("Na mochila: um golpe fatal deixa meio coração e 3 s de resistência.").tooltip("Recarrega em 30 minutos. Não funciona durante o desmoronamento.")
})
