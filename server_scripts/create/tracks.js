ServerEvents.recipes(event => {

    const greg = event.recipes.gtceu;

    let craftTrack = (name, materialExpensive, materialCheap, ties) => {

        greg
            .assembler('gtceu:track_' + name + '_expensive')
            .itemInputs(
                '4x ' + ties,
                '2x ' + materialExpensive
            )
            .itemOutputs('24x railways:track_' + name)
            .circuit(12)
            .duration(200)
            .EUt(4);
        greg
            .assembler('gtceu:track_' + name)
            .itemInputs(
                '8x ' + ties,
                '2x ' + materialCheap
            )
            .itemOutputs('48x railways:track_' + name)
            .circuit(12)
            .duration(200)
            .EUt(4);

        greg
            .assembler('gtceu:track_' + name + '_wide_expensive')
            .itemInputs(
                '6x ' + ties,
                '2x ' + materialExpensive
            )
            .itemOutputs('24x railways:track_' + name + '_wide')
            .circuit(13)
            .duration(200)
            .EUt(4);
        greg
            .assembler('gtceu:track_' + name + '_wide')
            .itemInputs(
                '12x ' + ties,
                '2x ' + materialCheap
            )
            .itemOutputs('48x railways:track_' + name + '_wide')
            .circuit(13)
            .duration(200)
            .EUt(4);

        greg
            .assembler('gtceu:track_' + name + '_narrow_expensive')
            .itemInputs(
                '2x ' + ties,
                '2x ' + materialExpensive
            )
            .itemOutputs('24x railways:track_' + name + '_narrow')
            .circuit(11)
            .duration(200)
            .EUt(4);
        greg
            .assembler('gtceu:track_' + name + '_narrow')
            .itemInputs(
                '4x ' + ties,
                '2x ' + materialCheap
            )
            .itemOutputs('48x railways:track_' + name + '_narrow')
            .circuit(11)
            .duration(200)
            .EUt(4);
    };

    craftTrack("acacia",            'gtceu:long_iron_rod',  'gtceu:long_steel_rod',     'minecraft:acacia_slab');
    craftTrack("birch",             'gtceu:long_iron_rod',  'gtceu:long_steel_rod',     'minecraft:birch_slab');
    craftTrack("dark_oak",          'gtceu:long_iron_rod',  'gtceu:long_steel_rod',     'minecraft:dark_oak_slab');
    craftTrack("oak",               'gtceu:long_iron_rod',  'gtceu:long_steel_rod',     'minecraft:oak_slab');
    craftTrack("spruce",            'gtceu:long_iron_rod',  'gtceu:long_steel_rod',     'minecraft:spruce_slab');
    craftTrack("mangrove",          'gtceu:long_iron_rod',  'gtceu:long_steel_rod',     'minecraft:mangrove_slab');
    craftTrack("cherry",            'gtceu:long_iron_rod',  'gtceu:long_steel_rod',     'minecraft:cherry_slab');
    craftTrack("bamboo",            'gtceu:long_iron_rod',  'gtceu:long_steel_rod',     'minecraft:bamboo');
    craftTrack("stripped_bamboo",   'gtceu:long_iron_rod',  'gtceu:long_steel_rod',     'minecraft:bamboo_slab');
    craftTrack("warped",            'gtceu:long_gold_rod',  'gtceu:long_electrum_rod',  'minecraft:warped_slab');
    craftTrack("crimson",           'gtceu:long_gold_rod',  'gtceu:long_electrum_rod',  'minecraft:crimson_slab');
    craftTrack("blackstone",        'gtceu:long_gold_rod',  'gtceu:long_electrum_rod',  'minecraft:polished_blackstone_brick_slab');
    craftTrack("ender",             'gtceu:long_iron_rod',  'gtceu:long_steel_rod',     'minecraft:end_stone_brick_slab');
    craftTrack("tieless",           'gtceu:long_iron_rod',  'gtceu:long_steel_rod',     'gtceu:glass_plate');

    // Andesite tracks

    greg
        .assembler('gtceu:track_andesite_expensive')
        .itemInputs(
            '4x minecraft:andesite_slab',
            '2x gtceu:long_iron_rod'
        )
        .itemOutputs('24x create:track')
        .circuit(12)
        .duration(200)
        .EUt(4);
    greg
        .assembler('gtceu:track_andesite')
        .itemInputs(
            '8x minecraft:andesite_slab',
            '2x gtceu:long_steel_rod'
        )
        .itemOutputs('48x create:track')
        .circuit(12)
        .duration(200)
        .EUt(4);
    greg
        .assembler('gtceu:track_andesite_wide_expensive')
        .itemInputs(
            '6x minecraft:andesite_slab',
            '2x gtceu:long_iron_rod'
        )
        .itemOutputs('24x railways:track_create_andesite_wide')
        .circuit(12)
        .duration(200)
        .EUt(4);
    greg
        .assembler('gtceu:track_andesite_wide')
        .itemInputs(
            '12x minecraft:andesite_slab',
            '2x gtceu:long_steel_rod'
        )
        .itemOutputs('48x railways:track_create_andesite_wide')
        .circuit(12)
        .duration(200)
        .EUt(4);
    greg
        .assembler('gtceu:track_andesite_narrow_expensive')
        .itemInputs(
            '2x minecraft:andesite_slab',
            '2x gtceu:long_iron_rod'
        )
        .itemOutputs('24x railways:track_create_andesite_narrow')
        .circuit(12)
        .duration(200)
        .EUt(4);
    greg
        .assembler('gtceu:track_andesite_narrow')
        .itemInputs(
            '4x minecraft:andesite_slab',
            '2x gtceu:long_steel_rod'
        )
        .itemOutputs('48x railways:track_create_andesite_narrow')
        .circuit(12)
        .duration(200)
        .EUt(4);

    // Phantom tracks

    greg
        .assembler('gtceu:track_phantom')
        .itemInputs(
            '4x gtceu:glass_plate',
            '2x gtceu:long_polyethylene_rod'
        )
        .itemOutputs('24x railways:track_phantom')
        .circuit(12)
        .duration(200)
        .EUt(4);
});
