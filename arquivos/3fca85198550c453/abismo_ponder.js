// O Abismo · animações do Ponder (segure W com o cursor no item). Texto curto, uma ideia por cena.
// "Como fazer": a base vira uma bancada de 3 por 3, cada item cai na sua casa e o resultado aparece no meio.

const OBELISCOS = ['waystones:waystone', 'waystones:mossy_waystone', 'waystones:sandy_waystone', 'waystones:deepslate_waystone', 'waystones:blackstone_waystone']
const FORNALHAS = ['ironfurnaces:copper_furnace', 'ironfurnaces:iron_furnace', 'ironfurnaces:gold_furnace', 'ironfurnaces:diamond_furnace']
const CANOS = ['pipez:item_pipe', 'pipez:fluid_pipe', 'pipez:energy_pipe', 'pipez:gas_pipe', 'pipez:universal_pipe']
const IMPLANTES = ['chromeware:surgery_chair', 'chromeware:augment_table']
const DO_ABISMO = OBELISCOS.concat(['waystones:warp_stone', 'explorerscompass:explorerscompass'], FORNALHAS, CANOS, IMPLANTES, ['easy_villagers:iron_farm'])

// ---- a bancada
// a câmera olha do norte, de frente: a direita de quem vê é o x menor e a linha de baixo do desenho é o z menor
const AO_LADO = [0, 1, 2]
const casa = (col, lin) => [3.5 - col, 1.05, 3.5 - lin]
/** Item parado no ar: sem isto ele atravessa a base e some. */
function item(scene, onde, qual) {
  const e = scene.world.createItemEntity(onde, [0, 0, 0], qual)
  scene.world.modifyEntity(e, x => x.setNoGravity(true))
  return e
}
function bancada(scene) {
  scene.rotateCameraY(35)
  scene.scaleSceneView(1.5)
  scene.showBasePlate()
  for (let x = 1; x <= 3; x++) for (let z = 1; z <= 3; z++) scene.world.setBlock([x, 0, z], 'minecraft:stripped_oak_wood', false)
  scene.idle(15)
}
/** Põe os itens do desenho, espera e troca tudo pelo resultado. */
function montar(scene, desenho, itens, resultado, texto) {
  const postos = []
  desenho.forEach((linha, l) => {
    linha.split('').forEach((letra, c) => {
      if (letra === ' ') return
      postos.push(item(scene, casa(c, l), itens[letra]))
      scene.idle(3)
    })
  })
  scene.idle(5)
  scene.text(80, texto, AO_LADO).placeNearTarget().attachKeyFrame()
  scene.idle(90)
  postos.forEach(p => scene.world.modifyEntity(p, e => e.discard()))
  scene.idle(3)
  const feito = item(scene, [2.5, 1.2, 2.5], resultado)
  scene.effects.indicateSuccess([2, 0, 2])
  scene.idle(35)
  return feito
}
const tirar = (scene, item) => { scene.world.modifyEntity(item, e => e.discard()); scene.idle(5) }

Ponder.tags(event => {
  event.createTag('abismo', 'minecraft:chiseled_deepslate', 'O Abismo', 'O que é feito ou funciona de um jeito próprio neste servidor', DO_ABISMO)
})

Ponder.registry(event => {
  // ---- obeliscos
  event.create(OBELISCOS).tag('kubejs:abismo').scene('pedra_de_viagem', 'Obeliscos de viagem', (scene, util) => {
    const a = [0, 1, 2], b = [4, 1, 2]
    const por = (p, lado) => {
      scene.world.setBlock(p, Block.id('waystones:waystone', { half: 'lower', facing: lado }).blockState, false)
      scene.world.setBlock([p[0], p[1] + 1, p[2]], Block.id('waystones:waystone', { half: 'upper', facing: lado }).blockState, false)
    }
    scene.showBasePlate()
    scene.idle(10)
    por(a, 'south'); por(b, 'south')
    scene.world.showSection([a, [a[0], 2, a[2]]], Facing.DOWN)
    scene.idle(8)
    scene.world.showSection([b, [b[0], 2, b[2]]], Facing.DOWN)
    scene.idle(15)
    scene.text(70, 'Toque em cada obelisco uma vez. Depois, um leva ao outro.', [0.5, 2.5, 2.5]).placeNearTarget().attachKeyFrame()
    scene.showControls(40, [0.5, 2, 2.5], 'down').rightClick()
    scene.idle(80)
    scene.text(70, 'Só entre obeliscos da mesma camada. Para mudar de camada, use a estação.', [4.5, 2.5, 2.5]).placeNearTarget().colored(PonderPalette.BLUE).attachKeyFrame()
    scene.idle(80)
    scene.text(70, 'Em luta, na arena ou na fuga, o obelisco não responde.', [2.5, 1, 2.5]).placeNearTarget().colored(PonderPalette.RED).attachKeyFrame()
    scene.idle(80)
    scene.text(70, 'Quando a caverna desmorona, os obeliscos dela somem.', [0.5, 2.5, 2.5]).placeNearTarget().attachKeyFrame()
    scene.world.hideSection([a, [a[0], 2, a[2]]], Facing.UP)
    scene.idle(6)
    scene.world.hideSection([b, [b[0], 2, b[2]]], Facing.UP)
    scene.idle(70)
  })
  event.create(OBELISCOS.concat(['waystones:warp_stone'])).tag('kubejs:abismo').scene('obelisco_receita', 'Como fazer um obelisco', (scene, util) => {
    bancada(scene)
    tirar(scene, montar(scene, ['GAG', 'AHA', 'GAG'], { G: 'minecraft:gold_ingot', A: 'minecraft:amethyst_shard', H: 'abismo:hematita_listada' }, 'waystones:warp_stone',
      'Primeiro a pedra de viagem: ouro, ametista e hematita listrada.'))
    montar(scene, [' S ', 'SWS', 'MIM'], { S: 'minecraft:stone_bricks', W: 'waystones:warp_stone', M: 'abismo:mancal', I: 'minecraft:iron_block' }, 'waystones:waystone',
      'Depois o obelisco: a pedra de viagem, dois mancais de hematita, um bloco de ferro e tijolos de pedra.')
    scene.idle(20)
  })

  // ---- bússola
  event.create('explorerscompass:explorerscompass').tag('kubejs:abismo').scene('bussola_receita', 'Bússola do Explorador', (scene, util) => {
    bancada(scene)
    const bussola = montar(scene, ['BQB', 'RCR', 'BLB'], { B: 'minecraft:blue_ice', Q: 'abismo:quartzo_glacial', R: 'abismo:rolamento_frio', C: 'minecraft:compass', L: 'minecraft:lapis_block' }, 'explorerscompass:explorerscompass',
      'Gelo azul, quartzo glacial, dois rolamentos criogênicos, lápis-lazúli e uma bússola comum.')
    scene.text(70, 'Use dentro de uma caverna: ela lista as ruínas daquela camada e aponta para a que você escolher.', AO_LADO).placeNearTarget().colored(PonderPalette.BLUE).attachKeyFrame()
    scene.showControls(40, [2.5, 2, 2.5], 'down').rightClick().withItem('explorerscompass:explorerscompass')
    scene.idle(80)
    scene.text(70, 'Cada busca custa um nível de experiência e gasta um pouco a bússola.', AO_LADO).placeNearTarget().attachKeyFrame()
    scene.idle(80)
    tirar(scene, bussola)
    montar(scene, ['BRL'], { B: 'explorerscompass:explorerscompass', R: 'abismo:rolamento_frio', L: 'minecraft:lapis_lazuli' }, 'explorerscompass:explorerscompass',
      'Para consertar: a bússola gasta, um rolamento criogênico e lápis-lazúli.')
    scene.idle(20)
  })

  // ---- fornalhas
  event.create(FORNALHAS).tag('kubejs:abismo').scene('fornalhas', 'Uma fornalha por camada', (scene, util) => {
    const f = [2, 1, 2]
    const troca = (id) => scene.world.setBlock(f, Block.id(id, { facing: 'north' }).blockState, true)
    const junta = (itens) => { const l = itens.map((i, n) => { const e = item(scene, [3.1 - n * 1.2, 2.2, 2.5], i); scene.idle(8); return e }); scene.idle(20); l.forEach(e => scene.world.modifyEntity(e, x => x.discard())) }
    scene.showBasePlate()
    scene.world.setBlock(f, Block.id('minecraft:furnace', { facing: 'north' }).blockState, false)
    scene.idle(10)
    scene.world.showSection(f, Facing.DOWN)
    scene.idle(15)
    scene.text(60, 'Tudo começa na fornalha comum.', [2.5, 1.8, 2.5]).placeNearTarget().attachKeyFrame()
    scene.idle(70)
    junta(['minecraft:iron_ingot', 'abismo:cal_viva']); troca('ironfurnaces:iron_furnace')
    scene.text(60, 'Ferro e cal dos jardins fazem a de ferro.', [2.5, 1.8, 2.5]).placeNearTarget().attachKeyFrame()
    scene.idle(70)
    junta(['minecraft:gold_ingot', 'abismo:mancal']); troca('ironfurnaces:gold_furnace')
    scene.text(60, 'Ouro e um mancal de hematita fazem a de ouro.', [2.5, 1.8, 2.5]).placeNearTarget().attachKeyFrame()
    scene.idle(70)
    junta(['minecraft:diamond', 'abismo:rolamento_frio']); troca('ironfurnaces:diamond_furnace')
    scene.text(60, 'Diamante e um rolamento criogênico fazem a de diamante.', [2.5, 1.8, 2.5]).placeNearTarget().attachKeyFrame()
    scene.idle(70)
    scene.text(80, 'Daí para baixo é igual: cada fornalha pede a anterior e uma peça da camada nova.', [2.5, 1.8, 2.5]).placeNearTarget().colored(PonderPalette.BLUE).attachKeyFrame()
    scene.idle(90)
    scene.text(80, 'O kit de melhoria troca a fornalha no lugar, sem perder o que está dentro.', [2.5, 1.8, 2.5]).placeNearTarget().attachKeyFrame()
    scene.idle(90)
  })

  // ---- canos
  event.create(CANOS).tag('kubejs:abismo').scene('canos', 'Canos do Pipez', (scene, util) => {
    bancada(scene)
    tirar(scene, montar(scene, ['IRI', 'DZD', 'III'], { I: 'minecraft:iron_ingot', R: 'minecraft:redstone', D: 'minecraft:dropper', Z: 'abismo:rolamento_frio' }, 'pipez:item_pipe',
      'O cano de itens leva um rolamento criogênico no meio e rende oito.'))
    tirar(scene, montar(scene, ['IRI', 'BZB', 'III'], { I: 'minecraft:iron_ingot', R: 'minecraft:redstone', B: 'minecraft:bucket', Z: 'abismo:rolamento_frio' }, 'pipez:fluid_pipe',
      'No de líquidos, baldes no lugar dos liberadores.'))
    scene.text(80, 'Os canos de energia e de gás, e as melhorias, pedem peças de camadas mais fundas.', AO_LADO).placeNearTarget().colored(PonderPalette.BLUE).attachKeyFrame()
    scene.idle(90)
  })

  // ---- implantes
  event.create(IMPLANTES).tag('kubejs:abismo').scene('implantes', 'Implantes não saem da bancada', (scene, util) => {
    const desenho = ['ZYZ', ' S ', 'BMB', 'ACA']
    const itens = { Z: 'abismo:valvula', Y: 'abismo:chassi', S: 'create:white_seat', B: 'create:brass_sheet', M: 'create:precision_mechanism', A: 'create:andesite_alloy', C: 'create:brass_casing' }
    const montadores = []
    desenho.forEach((linha, l) => linha.split('').forEach((letra, c) => { if (letra !== ' ') montadores.push([[3 - c, 4 - l, 2], itens[letra]]) }))
    scene.rotateCameraY(35)
    scene.showBasePlate()
    scene.idle(10)
    montadores.forEach(m => scene.world.setBlock(m[0], Block.id('create:mechanical_crafter', { facing: 'north', pointing: 'down' }).blockState, false))
    scene.world.showSection([1, 1, 2, 3, 4, 2], Facing.DOWN)
    scene.idle(20)
    scene.text(80, 'Cadeira, mesa e implantes são feitos no montador mecânico do Create.', [1, 3.5, 2]).placeNearTarget().attachKeyFrame()
    scene.idle(90)
    const postos = montadores.map(m => { const e = item(scene, [m[0][0] + 0.5, m[0][1] + 0.25, 1.7], m[1]); scene.idle(3); return e })
    scene.text(80, 'Um montador para cada casa do desenho. O JEI mostra o desenho de cada um.', [1, 2.5, 2]).placeNearTarget().attachKeyFrame()
    scene.idle(90)
    postos.forEach(p => scene.world.modifyEntity(p, e => e.discard()))
    item(scene, [2.5, 1.1, 1.2], 'chromeware:surgery_chair')
    scene.effects.indicateSuccess([2, 1, 2])
    scene.idle(30)
    scene.text(80, 'O corpo tem limite de implantes: escolher faz parte do jogo. A tela deles abre com Alt+B.', [1, 1.5, 1.5]).placeNearTarget().colored(PonderPalette.RED).attachKeyFrame()
    scene.idle(90)
  })

  // ---- fazenda de ferro
  event.create('easy_villagers:iron_farm').tag('kubejs:abismo').scene('fazenda_de_ferro', 'Fazenda de ferro', (scene, util) => {
    bancada(scene)
    tirar(scene, montar(scene, ['GGG', 'DLD', 'BSB'], { G: 'minecraft:glass_pane', D: 'minecraft:diamond', L: 'minecraft:lava_bucket', B: 'minecraft:iron_block', S: 'minecraft:stone' }, 'easy_villagers:iron_farm',
      'Dois blocos de ferro, dois diamantes, um balde de lava, pedra e vidro.'))
    const f = [2, 1, 2]
    scene.world.setBlock(f, Block.id('easy_villagers:iron_farm', { facing: 'north' }).blockState, false)
    scene.world.showSection(f, Facing.DOWN)
    scene.idle(15)
    scene.text(80, 'Ponha um aldeão dentro com o botão direito. Ela trabalha sozinha, mas devagar.', [2.5, 1.8, 2.5]).placeNearTarget().attachKeyFrame()
    scene.showControls(40, [2.5, 2.2, 2.5], 'down').rightClick().withItem('easy_villagers:villager')
    scene.idle(90)
  })
})
