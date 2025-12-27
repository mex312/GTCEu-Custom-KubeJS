ServerEvents.recipes(event => {

    const greg = event.recipes.gtceu;

    let id = 1;

    let craftAmmo = (name, stack, core) => {
        event.remove({ output: Item.of('tacz:ammo', '{AmmoId:"tacz:' + name + '"}') });

        greg
            .assembler("gtceu:ammo_" + name)
            .itemInputs(
                "8x gtceu:brass_foil",
                "gtceu:copper_foil",
                "4x " + core,
                "gunpowder"
            )
            .itemOutputs(
                Item.of('tacz:ammo', stack / 2, '{AmmoId:"tacz:' + name + '"}')
            )
            .circuit(id)
            .duration(200)
            .EUt(16);

        greg
            .assembler("gtceu:ammo_" + name + "_cheap")
            .itemInputs(
                "8x gtceu:brass_foil",
                "gtceu:copper_foil",
                "4x " + core,
                "createbigcannons:nitropowder"
            )
            .itemOutputs(
                Item.of('tacz:ammo', stack, '{AmmoId:"tacz:' + name + '"}')
            )
            .circuit(id)
            .duration(200)
            .EUt(16);
        
        id++;
    }

    craftAmmo("68x51fury", 60,  "gtceu:steel_bolt");
    craftAmmo("9mm",       60,  "gtceu:lead_bolt");
    craftAmmo("338",       30,  "gtceu:steel_bolt");
    craftAmmo("308",       48,  "gtceu:steel_bolt");
    craftAmmo("357mag",    48,  "gtceu:lead_bolt");
    craftAmmo("46x30",     60,  "gtceu:steel_bolt");
    craftAmmo("57x28",     60,  "gtceu:steel_bolt");  
    craftAmmo("45acp",     60,  "gtceu:lead_bolt");  
    craftAmmo("50bmg",     30,  "gtceu:steel_bolt");
    craftAmmo("30_06",     36,  "gtceu:steel_bolt");
    craftAmmo("50ae",      48,  "gtceu:lead_bolt");
    craftAmmo("545x39",    60,  "gtceu:steel_bolt");
    craftAmmo("45_70",     48,  "gtceu:lead_bolt");
    craftAmmo("762x25",    60,  "gtceu:lead_bolt");
    craftAmmo("556x45",    60,  "gtceu:steel_bolt");
    craftAmmo("58x42",     60,  "gtceu:steel_bolt");
    craftAmmo("762x39",    60,  "gtceu:lead_bolt");
    craftAmmo("762x54",    60,  "gtceu:steel_bolt");
});