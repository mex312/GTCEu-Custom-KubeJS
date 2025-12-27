ServerEvents.recipes(event => {

    const greg = event.recipes.gtceu;

    greg
        .assembler('gtceu:railway_casing')
        .itemInputs(
            '12x gtceu:brass_rod',
            '6x gtceu:steel_plate'
        )
        .itemOutputs('16x create:railway_casing')
        .circuit(6)
        .duration(50)
        .EUt(16);

    greg
        .assembler('gtceu:brass_casing')
        .itemInputs(
            '12x gtceu:brass_rod',
            '6x gtceu:treated_wood_plate'
        )
        .itemOutputs('16x create:brass_casing')
        .circuit(6)
        .duration(50)
        .EUt(16);

    greg
        .assembler('gtceu:andesite_casing')
        .itemInputs(
            '12x create:andesite_alloy',
            '6x gtceu:wood_plate'
        )
        .itemOutputs('16x create:andesite_casing')
        .circuit(6)
        .duration(50)
        .EUt(16);

    greg
        .assembler('gtceu:copper_casing')
        .itemInputs(
            '12x gtceu:copper_rod',
            '6x gtceu:wood_plate'
        )
        .itemOutputs('16x create:copper_casing')
        .circuit(6)
        .duration(50)
        .EUt(16);

});
