ServerEvents.recipes(event => {

    const greg = event.recipes.gtceu;

    event.remove({ output: "createbigcannons:guncotton" });

    greg
        .chemical_reactor("gtceu:guncotton_cheap")
        .itemInputs(
            "#forge:wool"
        )
        .inputFluids(
            "gtceu:nitration_mixture 100"
        )
        .itemOutputs(
            "16x createbigcannons:guncotton"
        )
        .outputFluids(
            "gtceu:diluted_sulfuric_acid 50"
        )
        .duration(20)
        .EUt(30);

    greg
        .chemical_reactor("gtceu:guncotton")
        .itemInputs(
            "minecraft:paper"
        )
        .inputFluids(
            "gtceu:nitration_mixture 100"
        )
        .itemOutputs(
            "4x createbigcannons:guncotton"
        )
        .outputFluids(
            "gtceu:diluted_sulfuric_acid 75"
        )
        .duration(40)
        .EUt(30);

    
    event.remove({ output: "createbigcannons:congealed_nitro" });
    event.remove({ output: "createbigcannons:hardened_nitro" });
    event.remove({ output: "createbigcannons:nitropowder" });

    greg
        .mixer("gtceu:nitropowder")
        .itemInputs(
            "createbigcannons:guncotton"
        )
        .inputFluids(
            "gtceu:toluene 50"
        )
        .itemOutputs(
            "16x createbigcannons:nitropowder"
        )
        .duration(200)
        .EUt(4)

});