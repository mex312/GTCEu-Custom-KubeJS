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
                "4x gunpowder"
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

    // -------------- 12 GAUGE --------------

    greg
        .assembler("gtceu:ammo_12g")
        .itemInputs(
            "2x gtceu:brass_foil",
            "6x gtceu:polyethylene_foil",
            "9x gtceu:lead_nugget",
            "4x gunpowder"
        )
        .itemOutputs(
            Item.of('tacz:ammo', 18, '{AmmoId:"tacz:12g"}')
        )
        .circuit(id)
        .duration(200)
        .EUt(16);

    greg
        .assembler("gtceu:ammo_12g_cheap")
        .itemInputs(
            "2x gtceu:brass_foil",
            "6x gtceu:polyethylene_foil",
            "9x gtceu:lead_nugget",
            "createbigcannons:nitropowder"
        )
        .itemOutputs(
            Item.of('tacz:ammo', 36, '{AmmoId:"tacz:12g"}')
        )
        .circuit(id)
        .duration(200)
        .EUt(16);

    id++;

    // -------------- 40MM GRENADE --------------

    greg
        .assembler("gtceu:ammo_40mm")
        .itemInputs(
            "8x gtceu:steel_foil",
            "8x gunpowder"
        )
        .itemOutputs(
            Item.of('tacz:ammo', 3, '{AmmoId:"tacz:40mm"}')
        )
        .circuit(id)
        .duration(200)
        .EUt(16);

    greg
        .assembler("gtceu:ammo_40mm_cheap")
        .itemInputs(
            "8x gtceu:steel_foil",
            "2x createbigcannons:nitropowder"
        )
        .itemOutputs(
            Item.of('tacz:ammo', 6, '{AmmoId:"tacz:40mm"}')
        )
        .circuit(id)
        .duration(200)
        .EUt(16);
    
    id++;

    // -------------- RPG ROCKET --------------

    greg
        .assembler("gtceu:ammo_rpg_rocket")
        .itemInputs(
            "2x gtceu:steel_plate",
            "gtceu:steel_rod",
            "gtceu:small_steel_spring",
            "8x gunpowder",
            "2x createbigcannons:nitropowder"
        )
        .itemOutputs(
            Item.of('tacz:ammo', 3, '{AmmoId:"tacz:rpg_rocket"}')
        )
        .circuit(id)
        .duration(200)
        .EUt(16);

    id++;
});