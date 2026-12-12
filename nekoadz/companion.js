(function () {
  var CATALOG = {"cdn":"https://nekoadz.vercel.app","companions":[{"id":"normal","name":"Normal","sheet":"/companions/normal.png","thumb":"/companions/thumbs/normal.png"},{"id":"albino","name":"Albino","sheet":"/companions/albino.png","thumb":"/companions/thumbs/albino.png"},{"id":"angry","name":"Angry","sheet":"/companions/angry.png","thumb":"/companions/thumbs/angry.png"},{"id":"ape","name":"Ape","sheet":"/companions/ape.png","thumb":"/companions/thumbs/ape.png"},{"id":"berry","name":"Berry","sheet":"/companions/berry.png","thumb":"/companions/thumbs/berry.png"},{"id":"booger","name":"Booger","sheet":"/companions/booger.png","thumb":"/companions/thumbs/booger.png"},{"id":"gremplin-a","name":"Gremplin Blue","sheet":"/companions/gremplin-a.png","thumb":"/companions/thumbs/gremplin-a.png"},{"id":"gremplin-b","name":"Gremplin Green","sheet":"/companions/gremplin-b.png","thumb":"/companions/thumbs/gremplin-b.png"},{"id":"undead","name":"Undead","sheet":"/companions/undead.png","thumb":"/companions/thumbs/undead.png"},{"id":"only-socks","name":"Only Socks","sheet":"/companions/only-socks.png","thumb":"/companions/thumbs/only-socks.png"},{"id":"cat-blue","name":"Cat Blue","sheet":"/companions/cat-blue.png","thumb":"/companions/thumbs/cat-blue.png"},{"id":"alien","name":"Alien","sheet":"/companions/alien.png","thumb":"/companions/thumbs/alien.png"},{"id":"bone","name":"Bone","sheet":"/companions/bone.png","thumb":"/companions/thumbs/bone.png"},{"id":"blood-bone","name":"Blood Bone","sheet":"/companions/blood-bone.png","thumb":"/companions/thumbs/blood-bone.png"},{"id":"ghost-bone","name":"Ghost Bone","sheet":"/companions/ghost-bone.png","thumb":"/companions/thumbs/ghost-bone.png"},{"id":"ghost","name":"Ghost","sheet":"/companions/ghost.png","thumb":"/companions/thumbs/ghost.png"},{"id":"gargoyle","name":"Gargoyle","sheet":"/companions/gargoyle.png","thumb":"/companions/thumbs/gargoyle.png"},{"id":"chimp","name":"Chimp","sheet":"/companions/chimp.png","thumb":"/companions/thumbs/chimp.png"},{"id":"gorilla","name":"Gorilla","sheet":"/companions/gorilla.png","thumb":"/companions/thumbs/gorilla.png"},{"id":"dog","name":"Dog","sheet":"/companions/dog.png","thumb":"/companions/thumbs/dog.png"},{"id":"gummy-blue","name":"Gummy Blue","sheet":"/companions/gummy-blue.png","thumb":"/companions/thumbs/gummy-blue.png"},{"id":"gummy-peach","name":"Gummy Peach","sheet":"/companions/gummy-peach.png","thumb":"/companions/thumbs/gummy-peach.png"},{"id":"gummy-raspberry","name":"Gummy Raspberry","sheet":"/companions/gummy-raspberry.png","thumb":"/companions/thumbs/gummy-raspberry.png"},{"id":"gummy-slime","name":"Gummy Slime","sheet":"/companions/gummy-slime.png","thumb":"/companions/thumbs/gummy-slime.png"},{"id":"gummy-tropical","name":"Gummy Tropical","sheet":"/companions/gummy-tropical.png","thumb":"/companions/thumbs/gummy-tropical.png"},{"id":"creep","name":"Creep","sheet":"/companions/creep.png","thumb":"/companions/thumbs/creep.png"},{"id":"toadbot","name":"Toadbot","sheet":"/companions/toadbot.png","thumb":"/companions/thumbs/toadbot.png"},{"id":"toadenza","name":"Toadenza","sheet":"/companions/toadenza.png","thumb":"/companions/thumbs/toadenza.png"},{"id":"pasty","name":"Pasty","sheet":"/companions/pasty.png","thumb":"/companions/thumbs/pasty.png"},{"id":"pox","name":"Pox","sheet":"/companions/pox.png","thumb":"/companions/thumbs/pox.png"},{"id":"lasagna","name":"Lasagna","sheet":"/companions/lasagna.png","thumb":"/companions/thumbs/lasagna.png"},{"id":"sleepy","name":"Sleepy","sheet":"/companions/sleepy.png","thumb":"/companions/thumbs/sleepy.png"},{"id":"hypnotic","name":"Hypnotic","sheet":"/companions/hypnotic.png","thumb":"/companions/thumbs/hypnotic.png"},{"id":"big-ghost","name":"Big Ghost","sheet":"/companions/big-ghost.png","thumb":"/companions/thumbs/big-ghost.png"}],"eyes":[{"id":"none","name":"None","sheet":"","thumb":""},{"id":"3d","name":"3D","sheet":"/companions/eyes/3d.png","thumb":"/companions/eyes/thumbs/3d.png"},{"id":"anime","name":"Anime","sheet":"/companions/eyes/anime.png","thumb":"/companions/eyes/thumbs/anime.png"},{"id":"awake","name":"Awake","sheet":"/companions/eyes/awake.png","thumb":"/companions/eyes/thumbs/awake.png"},{"id":"bandit","name":"Bandit","sheet":"/companions/eyes/bandit.png","thumb":"/companions/eyes/thumbs/bandit.png"},{"id":"big-crazy-orange","name":"Big Crazy Orange","sheet":"/companions/eyes/big-crazy-orange.png","thumb":"/companions/eyes/thumbs/big-crazy-orange.png"},{"id":"big-crazy-red","name":"Big Crazy Red","sheet":"/companions/eyes/big-crazy-red.png","thumb":"/companions/eyes/thumbs/big-crazy-red.png"},{"id":"big-yellow-side-eye","name":"Big Yellow Side-eye","sheet":"/companions/eyes/big-yellow-side-eye.png","thumb":"/companions/eyes/thumbs/big-yellow-side-eye.png"},{"id":"black-and-blue-goggles","name":"Black & Blue Goggles","sheet":"/companions/eyes/black-and-blue-goggles.png","thumb":"/companions/eyes/thumbs/black-and-blue-goggles.png"},{"id":"blue-eyeshadow","name":"Blue Eyeshadow","sheet":"/companions/eyes/blue-eyeshadow.png","thumb":"/companions/eyes/thumbs/blue-eyeshadow.png"},{"id":"butthole","name":"Butthole","sheet":"/companions/eyes/butthole.png","thumb":"/companions/eyes/thumbs/butthole.png"},{"id":"cool-shades","name":"Cool Shades","sheet":"/companions/eyes/cool-shades.png","thumb":"/companions/eyes/thumbs/cool-shades.png"},{"id":"creep","name":"Creep","sheet":"/companions/eyes/creep.png","thumb":"/companions/eyes/thumbs/creep.png"},{"id":"croaked","name":"Croaked","sheet":"/companions/eyes/croaked.png","thumb":"/companions/eyes/thumbs/croaked.png"},{"id":"dilated","name":"Dilated","sheet":"/companions/eyes/dilated.png","thumb":"/companions/eyes/thumbs/dilated.png"},{"id":"glowing-blue","name":"Glowing Blue","sheet":"/companions/eyes/glowing-blue.png","thumb":"/companions/eyes/thumbs/glowing-blue.png"},{"id":"glowing-red","name":"Glowing Red","sheet":"/companions/eyes/glowing-red.png","thumb":"/companions/eyes/thumbs/glowing-red.png"},{"id":"gold-specs","name":"Gold Specs","sheet":"/companions/eyes/gold-specs.png","thumb":"/companions/eyes/thumbs/gold-specs.png"},{"id":"green-eyeshadow","name":"Green Eyeshadow","sheet":"/companions/eyes/green-eyeshadow.png","thumb":"/companions/eyes/thumbs/green-eyeshadow.png"},{"id":"gremplin","name":"Gremplin","sheet":"/companions/eyes/gremplin.png","thumb":"/companions/eyes/thumbs/gremplin.png"},{"id":"judgment","name":"Judgment","sheet":"/companions/eyes/judgment.png","thumb":"/companions/eyes/thumbs/judgment.png"},{"id":"nerd","name":"Nerd","sheet":"/companions/eyes/nerd.png","thumb":"/companions/eyes/thumbs/nerd.png"},{"id":"nice-shades","name":"Nice Shades","sheet":"/companions/eyes/nice-shades.png","thumb":"/companions/eyes/thumbs/nice-shades.png"},{"id":"nounish-blue","name":"Nounish Blue","sheet":"/companions/eyes/nounish-blue.png","thumb":"/companions/eyes/thumbs/nounish-blue.png"},{"id":"nounish-red","name":"Nounish Red","sheet":"/companions/eyes/nounish-red.png","thumb":"/companions/eyes/thumbs/nounish-red.png"},{"id":"patch","name":"Patch","sheet":"/companions/eyes/patch.png","thumb":"/companions/eyes/thumbs/patch.png"},{"id":"red-and-black-goggles","name":"Red & Black Goggles","sheet":"/companions/eyes/red-and-black-goggles.png","thumb":"/companions/eyes/thumbs/red-and-black-goggles.png"},{"id":"round-shades","name":"Round Shades","sheet":"/companions/eyes/round-shades.png","thumb":"/companions/eyes/thumbs/round-shades.png"},{"id":"space","name":"Space","sheet":"/companions/eyes/space.png","thumb":"/companions/eyes/thumbs/space.png"},{"id":"thick-round","name":"Thick Round","sheet":"/companions/eyes/thick-round.png","thumb":"/companions/eyes/thumbs/thick-round.png"},{"id":"thick-square","name":"Thick Square","sheet":"/companions/eyes/thick-square.png","thumb":"/companions/eyes/thumbs/thick-square.png"},{"id":"undead","name":"Undead","sheet":"/companions/eyes/undead.png","thumb":"/companions/eyes/thumbs/undead.png"},{"id":"vampire","name":"Vampire","sheet":"/companions/eyes/vampire.png","thumb":"/companions/eyes/thumbs/vampire.png"},{"id":"violet-goggles","name":"Violet Goggles","sheet":"/companions/eyes/violet-goggles.png","thumb":"/companions/eyes/thumbs/violet-goggles.png"},{"id":"vr","name":"VR","sheet":"/companions/eyes/vr.png","thumb":"/companions/eyes/thumbs/vr.png"},{"id":"white-and-red-goggles","name":"White & Red Goggles","sheet":"/companions/eyes/white-and-red-goggles.png","thumb":"/companions/eyes/thumbs/white-and-red-goggles.png"}],"mouths":[{"id":"none","name":"None","sheet":"","thumb":""},{"id":"bandit-smile","name":"Bandit Smile","sheet":"/companions/mouths/bandit-smile.png","thumb":"/companions/mouths/thumbs/bandit-smile.png"},{"id":"bandit-wide","name":"Bandit Wide","sheet":"/companions/mouths/bandit-wide.png","thumb":"/companions/mouths/thumbs/bandit-wide.png"},{"id":"beard","name":"Beard","sheet":"/companions/mouths/beard.png","thumb":"/companions/mouths/thumbs/beard.png"},{"id":"blue-smile","name":"Blue Smile","sheet":"/companions/mouths/blue-smile.png","thumb":"/companions/mouths/thumbs/blue-smile.png"},{"id":"croak","name":"Croak","sheet":"/companions/mouths/croak.png","thumb":"/companions/mouths/thumbs/croak.png"},{"id":"green-bucktooth","name":"Green Bucktooth","sheet":"/companions/mouths/green-bucktooth.png","thumb":"/companions/mouths/thumbs/green-bucktooth.png"},{"id":"lincoln","name":"Lincoln","sheet":"/companions/mouths/lincoln.png","thumb":"/companions/mouths/thumbs/lincoln.png"},{"id":"peach-smile","name":"Peach Smile","sheet":"/companions/mouths/peach-smile.png","thumb":"/companions/mouths/thumbs/peach-smile.png"},{"id":"pink-bucktooth","name":"Pink Bucktooth","sheet":"/companions/mouths/pink-bucktooth.png","thumb":"/companions/mouths/thumbs/pink-bucktooth.png"},{"id":"purple-wide","name":"Purple Wide","sheet":"/companions/mouths/purple-wide.png","thumb":"/companions/mouths/thumbs/purple-wide.png"},{"id":"ribbit-blue","name":"Ribbit Blue","sheet":"/companions/mouths/ribbit-blue.png","thumb":"/companions/mouths/thumbs/ribbit-blue.png"},{"id":"sad","name":"Sad","sheet":"/companions/mouths/sad.png","thumb":"/companions/mouths/thumbs/sad.png"},{"id":"shifty","name":"Shifty","sheet":"/companions/mouths/shifty.png","thumb":"/companions/mouths/thumbs/shifty.png"},{"id":"slimy","name":"Slimy","sheet":"/companions/mouths/slimy.png","thumb":"/companions/mouths/thumbs/slimy.png"},{"id":"teal-smile","name":"Teal Smile","sheet":"/companions/mouths/teal-smile.png","thumb":"/companions/mouths/thumbs/teal-smile.png"},{"id":"teal-wide","name":"Teal Wide","sheet":"/companions/mouths/teal-wide.png","thumb":"/companions/mouths/thumbs/teal-wide.png"},{"id":"vampire","name":"Vampire","sheet":"/companions/mouths/vampire.png","thumb":"/companions/mouths/thumbs/vampire.png"},{"id":"well-actually","name":"Well Actually","sheet":"/companions/mouths/well-actually.png","thumb":"/companions/mouths/thumbs/well-actually.png"}],"accessoryI":[{"id":"none","name":"None","sheet":"","thumb":""},{"id":"one-fly","name":"One Fly","sheet":"/companions/accessories-i/one-fly.png","thumb":"/companions/accessories-i/thumbs/one-fly.png"},{"id":"mysterious-hoodie","name":"Mysterious Hoodie","sheet":"/companions/accessories-i/mysterious-hoodie.png","thumb":"/companions/accessories-i/thumbs/mysterious-hoodie.png"},{"id":"two-flies","name":"Two Flies","sheet":"/companions/accessories-i/two-flies.png","thumb":"/companions/accessories-i/thumbs/two-flies.png"},{"id":"three-flies","name":"Three Flies","sheet":"/companions/accessories-i/three-flies.png","thumb":"/companions/accessories-i/thumbs/three-flies.png"},{"id":"four-flies","name":"Four Flies","sheet":"/companions/accessories-i/four-flies.png","thumb":"/companions/accessories-i/thumbs/four-flies.png"},{"id":"toxic-lumps","name":"Toxic Lumps","sheet":"/companions/accessories-i/toxic-lumps.png","thumb":"/companions/accessories-i/thumbs/toxic-lumps.png"},{"id":"fly-lick","name":"Fly Lick","sheet":"/companions/accessories-i/fly-lick.png","thumb":"/companions/accessories-i/thumbs/fly-lick.png"},{"id":"explorer","name":"Explorer","sheet":"/companions/accessories-i/explorer.png","thumb":"/companions/accessories-i/thumbs/explorer.png"},{"id":"drive-thru","name":"Drive-thru","sheet":"/companions/accessories-i/drive-thru.png","thumb":"/companions/accessories-i/thumbs/drive-thru.png"}],"accessoryII":[{"id":"none","name":"None","sheet":"","thumb":""},{"id":"short-cigarette","name":"Short Cigarette","sheet":"/companions/accessories-ii/short-cigarette.png","thumb":"/companions/accessories-ii/thumbs/short-cigarette.png"},{"id":"long-cigarette","name":"Long Cigarette","sheet":"/companions/accessories-ii/long-cigarette.png","thumb":"/companions/accessories-ii/thumbs/long-cigarette.png"},{"id":"watch","name":"Watch","sheet":"/companions/accessories-ii/watch.png","thumb":"/companions/accessories-ii/thumbs/watch.png"},{"id":"earring","name":"Earring","sheet":"/companions/accessories-ii/earring.png","thumb":"/companions/accessories-ii/thumbs/earring.png"},{"id":"shackles","name":"Shackles","sheet":"/companions/accessories-ii/shackles.png","thumb":"/companions/accessories-ii/thumbs/shackles.png"},{"id":"blush","name":"Blush","sheet":"/companions/accessories-ii/blush.png","thumb":"/companions/accessories-ii/thumbs/blush.png"},{"id":"just-for-the-looks","name":"Just for the Looks","sheet":"/companions/accessories-ii/just-for-the-looks.png","thumb":"/companions/accessories-ii/thumbs/just-for-the-looks.png"},{"id":"chocolate","name":"Chocolate","sheet":"/companions/accessories-ii/chocolate.png","thumb":"/companions/accessories-ii/thumbs/chocolate.png"}],"heads":[{"id":"none","name":"None","sheet":"","thumb":""},{"id":"aqua-mohawk","name":"Aqua Mohawk","sheet":"/companions/heads/aqua-mohawk.png","thumb":"/companions/heads/thumbs/aqua-mohawk.png"},{"id":"aqua-puff","name":"Aqua Puff","sheet":"/companions/heads/aqua-puff.png","thumb":"/companions/heads/thumbs/aqua-puff.png"},{"id":"aqua-shave","name":"Aqua Shave","sheet":"/companions/heads/aqua-shave.png","thumb":"/companions/heads/thumbs/aqua-shave.png"},{"id":"aqua-sidepart","name":"Aqua Sidepart","sheet":"/companions/heads/aqua-sidepart.png","thumb":"/companions/heads/thumbs/aqua-sidepart.png"},{"id":"backward-cap","name":"Backward Cap","sheet":"/companions/heads/backward-cap.png","thumb":"/companions/heads/thumbs/backward-cap.png"},{"id":"black-sidepart","name":"Black Sidepart","sheet":"/companions/heads/black-sidepart.png","thumb":"/companions/heads/thumbs/black-sidepart.png"},{"id":"blonde-pigtails","name":"Blonde Pigtails","sheet":"/companions/heads/blonde-pigtails.png","thumb":"/companions/heads/thumbs/blonde-pigtails.png"},{"id":"blue-pigtails","name":"Blue Pigtails","sheet":"/companions/heads/blue-pigtails.png","thumb":"/companions/heads/thumbs/blue-pigtails.png"},{"id":"blue-shave","name":"Blue Shave","sheet":"/companions/heads/blue-shave.png","thumb":"/companions/heads/thumbs/blue-shave.png"},{"id":"bowlcut","name":"Bowlcut","sheet":"/companions/heads/bowlcut.png","thumb":"/companions/heads/thumbs/bowlcut.png"},{"id":"brain","name":"Brain","sheet":"/companions/heads/brain.png","thumb":"/companions/heads/thumbs/brain.png"},{"id":"crazy-blonde","name":"Crazy Blonde","sheet":"/companions/heads/crazy-blonde.png","thumb":"/companions/heads/thumbs/crazy-blonde.png"},{"id":"dark-pigtails","name":"Dark Pigtails","sheet":"/companions/heads/dark-pigtails.png","thumb":"/companions/heads/thumbs/dark-pigtails.png"},{"id":"dark-single-bun","name":"Dark Single Bun","sheet":"/companions/heads/dark-single-bun.png","thumb":"/companions/heads/thumbs/dark-single-bun.png"},{"id":"dark-tall-hat","name":"Dark Tall Hat","sheet":"/companions/heads/dark-tall-hat.png","thumb":"/companions/heads/thumbs/dark-tall-hat.png"},{"id":"fast-food","name":"Fast Food","sheet":"/companions/heads/fast-food.png","thumb":"/companions/heads/thumbs/fast-food.png"},{"id":"fez","name":"Fez","sheet":"/companions/heads/fez.png","thumb":"/companions/heads/thumbs/fez.png"},{"id":"floppy-hat","name":"Floppy Hat","sheet":"/companions/heads/floppy-hat.png","thumb":"/companions/heads/thumbs/floppy-hat.png"},{"id":"fun-cap","name":"Fun Cap","sheet":"/companions/heads/fun-cap.png","thumb":"/companions/heads/thumbs/fun-cap.png"},{"id":"grey-knit-hat","name":"Grey Knit Hat","sheet":"/companions/heads/grey-knit-hat.png","thumb":"/companions/heads/thumbs/grey-knit-hat.png"},{"id":"orange-bumps","name":"Orange Bumps","sheet":"/companions/heads/orange-bumps.png","thumb":"/companions/heads/thumbs/orange-bumps.png"},{"id":"orange-double-buns","name":"Orange Double Buns","sheet":"/companions/heads/orange-double-buns.png","thumb":"/companions/heads/thumbs/orange-double-buns.png"},{"id":"orange-knit-hat","name":"Orange Knit Hat","sheet":"/companions/heads/orange-knit-hat.png","thumb":"/companions/heads/thumbs/orange-knit-hat.png"},{"id":"orange-shave","name":"Orange Shave","sheet":"/companions/heads/orange-shave.png","thumb":"/companions/heads/thumbs/orange-shave.png"},{"id":"orange-tall-hat","name":"Orange Tall Hat","sheet":"/companions/heads/orange-tall-hat.png","thumb":"/companions/heads/thumbs/orange-tall-hat.png"},{"id":"periwinkle-cap","name":"Periwinkle Cap","sheet":"/companions/heads/periwinkle-cap.png","thumb":"/companions/heads/thumbs/periwinkle-cap.png"},{"id":"pink-puff","name":"Pink Puff","sheet":"/companions/heads/pink-puff.png","thumb":"/companions/heads/thumbs/pink-puff.png"},{"id":"plaid-cap","name":"Plaid Cap","sheet":"/companions/heads/plaid-cap.png","thumb":"/companions/heads/thumbs/plaid-cap.png"},{"id":"rainbow-mohawk","name":"Rainbow Mohawk","sheet":"/companions/heads/rainbow-mohawk.png","thumb":"/companions/heads/thumbs/rainbow-mohawk.png"},{"id":"red-gnome","name":"Red Gnome","sheet":"/companions/heads/red-gnome.png","thumb":"/companions/heads/thumbs/red-gnome.png"},{"id":"rusty-cap","name":"Rusty Cap","sheet":"/companions/heads/rusty-cap.png","thumb":"/companions/heads/thumbs/rusty-cap.png"},{"id":"short-feathered-hat","name":"Short Feathered Hat","sheet":"/companions/heads/short-feathered-hat.png","thumb":"/companions/heads/thumbs/short-feathered-hat.png"},{"id":"stringy","name":"Stringy","sheet":"/companions/heads/stringy.png","thumb":"/companions/heads/thumbs/stringy.png"},{"id":"super-stringy","name":"Super Stringy","sheet":"/companions/heads/super-stringy.png","thumb":"/companions/heads/thumbs/super-stringy.png"},{"id":"swept-orange","name":"Swept Orange","sheet":"/companions/heads/swept-orange.png","thumb":"/companions/heads/thumbs/swept-orange.png"},{"id":"swept-purple","name":"Swept Purple","sheet":"/companions/heads/swept-purple.png","thumb":"/companions/heads/thumbs/swept-purple.png"},{"id":"swept-teal","name":"Swept Teal","sheet":"/companions/heads/swept-teal.png","thumb":"/companions/heads/thumbs/swept-teal.png"},{"id":"swampy-bumps","name":"Swampy Bumps","sheet":"/companions/heads/swampy-bumps.png","thumb":"/companions/heads/thumbs/swampy-bumps.png"},{"id":"swampy-crazy","name":"Swampy Crazy","sheet":"/companions/heads/swampy-crazy.png","thumb":"/companions/heads/thumbs/swampy-crazy.png"},{"id":"swampy-double-bun","name":"Swampy Double Bun","sheet":"/companions/heads/swampy-double-bun.png","thumb":"/companions/heads/thumbs/swampy-double-bun.png"},{"id":"swampy-flattop","name":"Swampy Flattop","sheet":"/companions/heads/swampy-flattop.png","thumb":"/companions/heads/thumbs/swampy-flattop.png"},{"id":"swampy-sidepart","name":"Swampy Sidepart","sheet":"/companions/heads/swampy-sidepart.png","thumb":"/companions/heads/thumbs/swampy-sidepart.png"},{"id":"swampy-single-bun","name":"Swampy Single Bun","sheet":"/companions/heads/swampy-single-bun.png","thumb":"/companions/heads/thumbs/swampy-single-bun.png"},{"id":"teal-gnome","name":"Teal Gnome","sheet":"/companions/heads/teal-gnome.png","thumb":"/companions/heads/thumbs/teal-gnome.png"},{"id":"teal-knit-hat","name":"Teal Knit Hat","sheet":"/companions/heads/teal-knit-hat.png","thumb":"/companions/heads/thumbs/teal-knit-hat.png"},{"id":"toadstool","name":"Toadstool","sheet":"/companions/heads/toadstool.png","thumb":"/companions/heads/thumbs/toadstool.png"},{"id":"tophat","name":"Tophat","sheet":"/companions/heads/tophat.png","thumb":"/companions/heads/thumbs/tophat.png"},{"id":"truffle","name":"Truffle","sheet":"/companions/heads/truffle.png","thumb":"/companions/heads/thumbs/truffle.png"},{"id":"vampire-head","name":"Vampire","sheet":"/companions/heads/vampire-head.png","thumb":"/companions/heads/thumbs/vampire-head.png"},{"id":"wild-black","name":"Wild Black","sheet":"/companions/heads/wild-black.png","thumb":"/companions/heads/thumbs/wild-black.png"},{"id":"wild-orange","name":"Wild Orange","sheet":"/companions/heads/wild-orange.png","thumb":"/companions/heads/thumbs/wild-orange.png"},{"id":"wild-white","name":"Wild White","sheet":"/companions/heads/wild-white.png","thumb":"/companions/heads/thumbs/wild-white.png"},{"id":"wizard","name":"Wizard","sheet":"/companions/heads/wizard.png","thumb":"/companions/heads/thumbs/wizard.png"},{"id":"yellow-flattop","name":"Yellow Flattop","sheet":"/companions/heads/yellow-flattop.png","thumb":"/companions/heads/thumbs/yellow-flattop.png"}],"clothes":[{"id":"none","name":"None","sheet":"","thumb":""},{"id":"force-hoodie","name":"Force Hoodie","sheet":"/companions/clothes/force-hoodie.png","thumb":"/companions/clothes/thumbs/force-hoodie.png"},{"id":"grey-hoodie","name":"Grey Hoodie","sheet":"/companions/clothes/grey-hoodie.png","thumb":"/companions/clothes/thumbs/grey-hoodie.png"},{"id":"slime-hoodie","name":"Slime Hoodie","sheet":"/companions/clothes/slime-hoodie.png","thumb":"/companions/clothes/thumbs/slime-hoodie.png"}],"alienHeadIds":["aqua-mohawk","aqua-puff","aqua-shave","aqua-sidepart","backward-cap","black-sidepart","blonde-pigtails","blue-pigtails","blue-shave","bowlcut","brain","crazy-blonde","dark-pigtails","dark-single-bun","dark-tall-hat","fast-food","fez","floppy-hat","fun-cap","grey-knit-hat","orange-bumps","orange-double-buns","orange-knit-hat","orange-shave","orange-tall-hat","periwinkle-cap","pink-puff","plaid-cap","rainbow-mohawk","red-gnome","rusty-cap","short-feathered-hat","stringy","super-stringy","swampy-bumps","swampy-crazy","swampy-double-bun","swampy-flattop","swampy-sidepart","swampy-single-bun","swept-orange","swept-purple","swept-teal","teal-gnome","teal-knit-hat","toadstool","tophat","truffle","vampire-head","wild-black","wild-orange","wild-white","wizard","yellow-flattop"],"boneHeadIds":["aqua-mohawk","aqua-puff","aqua-shave","aqua-sidepart","backward-cap","black-sidepart","blonde-pigtails","blue-pigtails","blue-shave","bowlcut","brain","crazy-blonde","dark-pigtails","dark-single-bun","dark-tall-hat","fast-food","fez","floppy-hat","fun-cap","grey-knit-hat","orange-bumps","orange-double-buns","orange-knit-hat","orange-shave","orange-tall-hat","periwinkle-cap","pink-puff","plaid-cap","rainbow-mohawk","red-gnome","rusty-cap","short-feathered-hat","stringy","super-stringy","swept-orange","swept-purple","swept-teal","swampy-bumps","swampy-crazy","swampy-double-bun","swampy-flattop","swampy-sidepart","swampy-single-bun","teal-gnome","teal-knit-hat","toadstool","tophat","truffle","vampire-head","wild-black","wild-orange","wild-white","wizard","yellow-flattop"],"sizes":[64,128,192],"speeds":[{"delay":250,"label":"Slow"},{"delay":120,"label":"Normal"},{"delay":80,"label":"Fast"},{"delay":50,"label":"Super fast"}]};
  var CDN = CATALOG.cdn;
  var KEYS = {
    companion: "nekoadz:companion",
    size: "nekoadz:size",
    eyes: "nekoadz:eyes",
    mouth: "nekoadz:mouth",
    accI: "nekoadz:accessory-i",
    accII: "nekoadz:accessory-ii",
    head: "nekoadz:head",
    clothes: "nekoadz:clothes",
    speed: "nekoadz:speed",
    looksBrown: "nekoadz:jftl-brown",
    sweptExplorer: "nekoadz:swept-orange-explorer",
  };

  var BONE = { bone: 1, "blood-bone": 1, "ghost-bone": 1 };
  var BODY_HEAD = { ape: 1, chimp: 1, gorilla: 1, toadbot: 1 };
  var ALIEN_HEAD = {};
  var BONE_HEAD = {};
  (CATALOG.alienHeadIds || []).forEach(function (id) { ALIEN_HEAD[id] = 1; });
  (CATALOG.boneHeadIds || []).forEach(function (id) { BONE_HEAD[id] = 1; });

  var tokenCache = null;
  var panelEl = null;
  var tokenStatusEl = null;
  var COMPANIONS = CATALOG.companions;
  var LEN = COMPANIONS.length;
  var spin = 0;
  var spinRef = 0;
  var slotRef = 0;
  var live = false;
  var coastRaf = null;
  var carouselWired = false;
  var gifBg = "dark";
  var listedToken = null;
  var GIF_BACKGROUNDS = [
    { id: "95", title: "95" },
    { id: "blanket", title: "Blanket" },
    { id: "deadred", title: "Deadred" },
    { id: "bruise", title: "Bruise" },
    { id: "blood", title: "Blood" },
    { id: "bubblegum", title: "Bubblegum" },
    { id: "damp", title: "Damp" },
    { id: "dark", title: "Dark" },
    { id: "ghost-crash", title: "Ghost Crash" },
    { id: "greige", title: "Greige" },
    { id: "grey-foam", title: "Grey Foam" },
    { id: "greyteal", title: "Greyteal" },
    { id: "matrix", title: "Matrix" },
    { id: "middlegrey", title: "Middlegrey" },
    { id: "mold", title: "Mold" },
    { id: "salmon", title: "Salmon" },
    { id: "universe-foam", title: "Universe Foam" },
    { id: "violet", title: "Violet" },
  ];
  var tileBgUrl = "";
  var tileBgJob = 0;
  var reducedMotion = false;
  try {
    reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  } catch (e) {}
  var drag = {
    x: 0,
    lastX: 0,
    lastT: 0,
    vx: 0,
    origin: 0,
    active: false,
    locked: false,
    tile: 64,
  };

  function wrap(value) {
    return ((value % LEN) + LEN) % LEN;
  }

  function shortest(from, to) {
    var delta = wrap(to) - wrap(from);
    if (delta > LEN / 2) delta -= LEN;
    if (delta < -LEN / 2) delta += LEN;
    return delta;
  }

  function companionIndex(id) {
    for (var i = 0; i < LEN; i++) {
      if (COMPANIONS[i].id === id) return i;
    }
    return 0;
  }


  function abs(url) {
    if (!url) return "";
    if (/^(?:https?:|data:|blob:)/i.test(url)) return url;
    if (url.charAt(0) === "/") return CDN + url;
    return CDN + "/" + url;
  }

  function liveAsset(url) {
    return url && url.indexOf("/placeholders/") === -1 ? url : "";
  }

  function storageGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
  }
  function storageSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* private */ }
  }

  function findById(list, id, fallback) {
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return fallback || list[0];
  }

  function isCigarette(id) {
    return id === "short-cigarette" || id === "long-cigarette" || id === "just-for-the-looks";
  }

  function mouthIsOn() {
    var id = storageGet(KEYS.mouth);
    return Boolean(id && id !== "none");
  }

  function cigaretteIsOn() {
    var id = storageGet(KEYS.accII);
    if (id === null) return true; // default accessory II is short cigarette
    return isCigarette(id);
  }

  function boneMouthOn() {
    return mouthIsOn() || cigaretteIsOn();
  }

  function looksIsBrown() {
    return storageGet(KEYS.looksBrown) === "1";
  }

  function sweptOrangeExplorerOn() {
    return storageGet(KEYS.sweptExplorer) === "1";
  }

  function accessoryIIFileName(traitId) {
    if (traitId === "just-for-the-looks" && looksIsBrown()) return "just-for-the-looks-brown";
    return traitId;
  }

  function headFileName(traitId) {
    if (traitId === "swept-orange" && sweptOrangeExplorerOn()) return "swept-orange-explorer";
    return traitId;
  }

  function eyesFolder(companionId, hasMouth) {
    if (BONE[companionId]) return hasMouth ? "bone-mouth" : "bone";
    if (companionId === "alien") return "alien";
    if (companionId === "toadbot") return "toadbot";
    return "";
  }

  function accessoryIFolder(companionId, hasMouth, traitId) {
    if (traitId === "fly-lick") {
      if (companionId === "ape" || companionId === "chimp" || companionId === "toadbot") return companionId;
      return "";
    }
    if (traitId === "drive-thru") {
      if (BONE[companionId]) return "bone";
      if (companionId === "alien") return "alien";
      return "";
    }
    if (traitId !== "mysterious-hoodie") return "";
    var folder = eyesFolder(companionId, hasMouth);
    if (folder === "bone" || folder === "bone-mouth" || folder === "toadbot") return folder;
    return "";
  }

  function accessoryIIFolder(companionId, hasMouthTrait, traitId) {
    if (traitId === "earring") {
      if (!BONE[companionId]) return "";
      return hasMouthTrait ? "bone-mouth" : "bone";
    }
    if (traitId === "chocolate") {
      if (companionId === "alien" && !hasMouthTrait) return "alien";
      return "";
    }
    if (traitId === "shackles") return BONE[companionId] ? "bone" : "";
    if (traitId === "blush") return companionId === "alien" ? "alien" : "";
    if (
      traitId !== "short-cigarette" &&
      traitId !== "long-cigarette" &&
      traitId !== "just-for-the-looks"
    ) return "";
    if (companionId === "alien") return hasMouthTrait ? "alien-mouth" : "alien";
    if (companionId === "berry") return "berry";
    return "";
  }

  function readCompanion() {
    return findById(CATALOG.companions, storageGet(KEYS.companion), CATALOG.companions[0]);
  }
  function readEyes() { return findById(CATALOG.eyes, storageGet(KEYS.eyes), CATALOG.eyes[0]); }
  function readMouth() { return findById(CATALOG.mouths, storageGet(KEYS.mouth), CATALOG.mouths[0]); }
  function readAccI() { return findById(CATALOG.accessoryI, storageGet(KEYS.accI), CATALOG.accessoryI[0]); }
  function readAccII() {
    var fallback = CATALOG.accessoryII[1] || CATALOG.accessoryII[0];
    var raw = storageGet(KEYS.accII);
    if (raw === null) return fallback;
    return findById(CATALOG.accessoryII, raw, fallback);
  }
  function readHead() { return findById(CATALOG.heads, storageGet(KEYS.head), CATALOG.heads[0]); }
  function readClothes() { return findById(CATALOG.clothes, storageGet(KEYS.clothes), CATALOG.clothes[0]); }
  function readSize() {
    var n = Number(storageGet(KEYS.size));
    return n === 64 || n === 192 ? n : 128;
  }
  function readSpeed() {
    var n = Number(storageGet(KEYS.speed));
    for (var i = 0; i < CATALOG.speeds.length; i++) {
      if (CATALOG.speeds[i].delay === n) return n;
    }
    return 120;
  }

  function bodySheet(companion, hasMouth) {
    companion = companion || readCompanion();
    if (hasMouth === undefined) hasMouth = boneMouthOn();
    if (hasMouth && BONE[companion.id]) return "/companions/" + companion.id + "-mouth.png";
    return companion.sheet;
  }

  function eyesSheet(trait, companionId, hasMouth) {
    trait = trait || readEyes();
    companionId = companionId || readCompanion().id;
    if (hasMouth === undefined) hasMouth = boneMouthOn();
    if (!liveAsset(trait.sheet)) return "";
    var folder = eyesFolder(companionId, hasMouth);
    if (folder) return "/companions/eyes/" + folder + "/" + trait.id + ".png";
    return trait.sheet;
  }

  function mouthSheet(trait, companionId) {
    trait = trait || readMouth();
    companionId = companionId || readCompanion().id;
    if (!liveAsset(trait.sheet)) return "";
    if (BONE[companionId]) return "/companions/mouths/bone/" + trait.id + ".png";
    if (companionId === "alien") return "/companions/mouths/alien/" + trait.id + ".png";
    return trait.sheet;
  }

  function accessoryISheet(trait, companionId, hasMouth) {
    trait = trait || readAccI();
    companionId = companionId || readCompanion().id;
    if (hasMouth === undefined) hasMouth = boneMouthOn();
    if (!liveAsset(trait.sheet)) return "";
    var folder = accessoryIFolder(companionId, hasMouth, trait.id);
    if (folder) return "/companions/accessories-i/" + folder + "/" + trait.id + ".png";
    return trait.sheet;
  }

  function accessoryIISheet(trait, companionId, hasMouthTrait) {
    trait = trait || readAccII();
    companionId = companionId || readCompanion().id;
    if (hasMouthTrait === undefined) hasMouthTrait = readMouth().id !== "none";
    if (trait.id === "chocolate" && BONE[companionId]) return "";
    if (!liveAsset(trait.sheet)) return "";
    var folder = accessoryIIFolder(companionId, hasMouthTrait, trait.id);
    var file = accessoryIIFileName(trait.id);
    if (folder) return "/companions/accessories-ii/" + folder + "/" + file + ".png";
    if (file !== trait.id) return "/companions/accessories-ii/" + file + ".png";
    return trait.sheet;
  }

  function headSheet(trait, companionId, mouthOn) {
    trait = trait || readHead();
    companionId = companionId || readCompanion().id;
    if (mouthOn === undefined) mouthOn = boneMouthOn();
    if (trait.id === "none") return "";
    var folder = "";
    if (companionId === "alien") folder = "alien";
    else if (BONE[companionId]) folder = mouthOn ? "bone-mouth" : "bone";
    else if (BODY_HEAD[companionId]) folder = companionId;
    if (folder) {
      if (companionId === "alien" && !ALIEN_HEAD[trait.id]) return "";
      if ((BONE[companionId] || BODY_HEAD[companionId]) && !BONE_HEAD[trait.id]) return "";
      return "/companions/heads/" + folder + "/" + trait.id + ".png";
    }
    var file = headFileName(trait.id);
    if (file !== trait.id) return "/companions/heads/" + file + ".png";
    return liveAsset(trait.sheet) ? trait.sheet : "";
  }

  function clothesSheet(trait) {
    trait = trait || readClothes();
    return liveAsset(trait.sheet) || "";
  }

  function eyesThumb(trait, companionId, hasMouth) {
    trait = trait || readEyes();
    companionId = companionId || readCompanion().id;
    if (hasMouth === undefined) hasMouth = boneMouthOn();
    if (!liveAsset(trait.thumb) || !liveAsset(trait.sheet)) return "";
    var folder = eyesFolder(companionId, hasMouth);
    if (folder) return "/companions/eyes/" + folder + "/thumbs/" + trait.id + ".png";
    return trait.thumb;
  }

  function mouthThumb(trait, companionId) {
    trait = trait || readMouth();
    companionId = companionId || readCompanion().id;
    if (!liveAsset(trait.thumb)) return "";
    if (BONE[companionId]) return "/companions/mouths/bone/thumbs/" + trait.id + ".png";
    if (companionId === "alien") return "/companions/mouths/alien/thumbs/" + trait.id + ".png";
    return trait.thumb;
  }

  function accessoryIThumb(trait, companionId, hasMouth) {
    trait = trait || readAccI();
    companionId = companionId || readCompanion().id;
    if (hasMouth === undefined) hasMouth = boneMouthOn();
    if (!liveAsset(trait.thumb) || !liveAsset(trait.sheet)) return "";
    var folder = accessoryIFolder(companionId, hasMouth, trait.id);
    if (folder) return "/companions/accessories-i/" + folder + "/thumbs/" + trait.id + ".png";
    return trait.thumb;
  }

  function accessoryIIThumb(trait, companionId, hasMouthTrait) {
    trait = trait || readAccII();
    companionId = companionId || readCompanion().id;
    if (hasMouthTrait === undefined) hasMouthTrait = readMouth().id !== "none";
    if (trait.id === "chocolate" && BONE[companionId]) return "";
    if (!liveAsset(trait.thumb) || !liveAsset(trait.sheet)) return "";
    var folder = accessoryIIFolder(companionId, hasMouthTrait, trait.id);
    var file = accessoryIIFileName(trait.id);
    if (folder) return "/companions/accessories-ii/" + folder + "/thumbs/" + file + ".png";
    if (file !== trait.id) return "/companions/accessories-ii/thumbs/" + file + ".png";
    return trait.thumb;
  }

  function headThumb(trait, companionId, mouthOn) {
    var sheet = headSheet(trait, companionId, mouthOn);
    if (!sheet) return "";
    return sheet.replace(/\.png$/, "").replace(/\/([^/]+)$/, "/thumbs/$1.png");
  }

  function clothesThumb(trait) {
    trait = trait || readClothes();
    return liveAsset(trait.thumb) || "";
  }

  function accessoryIIForCompanion(id, companionId) {
    if (id === "chocolate" && BONE[companionId]) return "none";
    return id;
  }

  function layers() {
    var companion = readCompanion();
    var mouth = readMouth();
    var hasMouthTrait = mouth.id !== "none";
    var hasMouth = boneMouthOn();
    return {
      cat: abs(bodySheet(companion, hasMouth)),
      overlay: abs(eyesSheet(readEyes(), companion.id, hasMouth)),
      mouth: abs(mouthSheet(mouth, companion.id)),
      acci: abs(accessoryISheet(readAccI(), companion.id, hasMouth)),
      accii: abs(accessoryIISheet(readAccII(), companion.id, hasMouthTrait)),
      head: abs(headSheet(readHead(), companion.id, hasMouth)),
      clothes: abs(clothesSheet(readClothes())),
      size: String(readSize()),
      delay: String(readSpeed()),
    };
  }

  function emitLayers() {
    var L = layers();
    window.dispatchEvent(new CustomEvent("nekoadz:companion", { detail: L.cat }));
    window.dispatchEvent(new CustomEvent("nekoadz:eyes", { detail: L.overlay }));
    window.dispatchEvent(new CustomEvent("nekoadz:mouth", { detail: L.mouth }));
    window.dispatchEvent(new CustomEvent("nekoadz:accessory-i", { detail: L.acci }));
    window.dispatchEvent(new CustomEvent("nekoadz:accessory-ii", { detail: L.accii }));
    window.dispatchEvent(new CustomEvent("nekoadz:head", { detail: L.head }));
    window.dispatchEvent(new CustomEvent("nekoadz:clothes", { detail: L.clothes }));
    window.dispatchEvent(new CustomEvent("nekoadz:size", { detail: Number(L.size) }));
    window.dispatchEvent(new CustomEvent("nekoadz:speed", { detail: Number(L.delay) }));
  }

  function stop() {
    var script = document.getElementById("oneko-script");
    if (script) script.remove();
    var el = document.getElementById("oneko");
    if (el) el.remove();
  }

  function start() {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    stop();
    var L = layers();
    var script = document.createElement("script");
    script.id = "oneko-script";
    script.src = "nekoadz/oneko.js?v=companion-1";
    script.dataset.cdn = CDN;
    script.dataset.cat = L.cat;
    script.dataset.size = L.size;
    script.dataset.delay = L.delay;
    if (L.overlay) script.dataset.overlay = L.overlay;
    if (L.mouth) script.dataset.mouth = L.mouth;
    if (L.acci) script.dataset.acci = L.acci;
    if (L.accii) script.dataset.accii = L.accii;
    if (L.head) script.dataset.head = L.head;
    if (L.clothes) script.dataset.clothes = L.clothes;
    document.body.appendChild(script);
  }

  function setTrait(key, id) {
    storageSet(key, id);
    if (document.getElementById("oneko")) emitLayers();
    renderCoverflow();
  }

  function optionHtml(list, selected, thumbFn) {
    var companionId = readCompanion().id;
    var hasMouth = boneMouthOn();
    var hasMouthTrait = readMouth().id !== "none";
    return list.map(function (item) {
      var thumb = thumbFn ? thumbFn(item, companionId, hasMouth, hasMouthTrait) : "";
      var sel = item.id === selected ? " selected" : "";
      var label = item.name || item.id;
      if (thumb) {
        return '<option value="' + item.id + '"' + sel + ' data-thumb="' + abs(thumb) + '">' + label + "</option>";
      }
      return '<option value="' + item.id + '"' + sel + ">" + label + "</option>";
    }).join("");
  }

  function tileLayers(companion) {
    var mouth = readMouth();
    var eyes = readEyes();
    var accI = readAccI();
    var accII = readAccII();
    var head = readHead();
    var clothes = readClothes();
    var mouthy = boneMouthOn();
    var hasMouthTrait = mouth.id !== "none";
    var overlay = eyesSheet(eyes, companion.id, mouthy);
    var mouthOverlay = mouthSheet(mouth, companion.id);
    var accIUrl = accessoryISheet(accI, companion.id, mouthy);
    var accIIUrl = accessoryIISheet(accII, companion.id, hasMouthTrait);
    var stacked = accI.id === "explorer" ? [accIUrl, accIIUrl] : [accIIUrl, accIUrl];
    return stacked
      .concat([
        overlay,
        headSheet(head, companion.id, mouthy),
        clothesSheet(clothes),
        mouthOverlay,
        bodySheet(companion, mouthy),
      ])
      .filter(Boolean)
      .map(function (url) {
        return 'url("' + abs(url) + '")';
      })
      .join(", ");
  }

  function buildPanel() {
    if (panelEl) return panelEl;
    var dialog = document.createElement("dialog");
    dialog.id = "toad-customize";
    dialog.className = "toad-customize toad-picker";
    dialog.innerHTML =
      '<div class="toad-picker-shell">' +
      '<button type="button" class="toad-customize-close" id="toad-close" aria-label="Close">×</button>' +
      '<div class="toad-coverflow-wrap">' +
      '<button type="button" class="toad-coverflow-nav toad-coverflow-prev" id="toad-prev" aria-label="Previous companion">‹</button>' +
      '<div class="coverflow" id="toad-coverflow"></div>' +
      '<button type="button" class="toad-coverflow-nav toad-coverflow-next" id="toad-next" aria-label="Next companion">›</button>' +
      "</div>" +
      '<div class="toad-picker-spawn-row">' +
      '<button type="button" class="nk-btn nk-btn-spawn" id="toad-apply-spawn"><span aria-hidden="true">▷</span> Spawn</button>' +
      "</div>" +
      '<p class="toad-picker-summary" id="toad-coverflow-name"></p>' +
      '<div class="toad-picker-tools">' +
      '<button type="button" class="nk-btn" id="toad-randomize"><span aria-hidden="true">⇄</span> Randomize</button>' +
      '<button type="button" class="nk-btn" id="toad-open-traits"><span aria-hidden="true">⚙</span> Customize</button>' +
      '<button type="button" class="nk-btn" id="toad-open-token"><span aria-hidden="true">#</span> Token ID</button>' +
      "</div>" +
      '<div class="toad-picker-downloads">' +
      '<a class="nk-btn nk-btn-primary" id="toad-dl-ext" href="https://nekoadz.vercel.app/" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">↓</span> Download Extension</a>' +
      '<a class="nk-btn" id="toad-dl-gif" href="https://nekoadz.vercel.app/" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">↓</span> Download GIF</a>' +
      '<a class="nk-btn" id="toad-dl-pfp" href="https://nekoadz.vercel.app/" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">▦</span> PFP</a>' +
      '<a class="nk-btn" id="toad-post-x" href="https://twitter.com/intent/tweet?text=Nekoadz" target="_blank" rel="noopener noreferrer"><span aria-hidden="true">↗</span> Post on X</a>' +
      "</div>" +
      '<p class="toad-picker-help">Unzip, then load the folder as an extension in Chrome, Edge, Brave, or Firefox. No extra add-ons.</p>' +
      "</div>" +
      '<dialog class="toad-sheet" id="toad-traits-sheet">' +
      '<form method="dialog" class="toad-sheet-card">' +
      '<div class="toad-customize-head"><div><p class="toad-customize-kicker">Traits</p><h2>Customize</h2></div>' +
      '<button type="submit" class="toad-customize-close" value="close" aria-label="Close traits">×</button></div>' +
      '<div class="toad-customize-rows" id="toad-rows"></div>' +
      '<button type="submit" class="nk-btn nk-btn-primary" value="close">Done</button>' +
      "</form></dialog>" +
      '<dialog class="toad-sheet" id="toad-token-sheet">' +
      '<form method="dialog" class="toad-sheet-card" id="toad-token-form">' +
      '<div class="toad-customize-head"><div><p class="toad-customize-kicker">Lookup</p><h2>Token ID</h2>' +
      '<p class="toad-customize-lede">Cryptoadz 1–6969. Loads matching companion traits.</p></div>' +
      '<button type="submit" class="toad-customize-close" value="close" aria-label="Close token">×</button></div>' +
      '<div class="toad-token-row">' +
      '<input id="toad-token" type="number" min="1" max="6969" value="1" inputmode="numeric">' +
      '<button type="button" class="nk-btn" id="toad-token-go">Apply</button>' +
      "</div>" +
      '<p class="toad-token-status" id="toad-token-status"></p>' +
      "</form></dialog>";

    document.body.appendChild(dialog);
    panelEl = dialog;
    tokenStatusEl = dialog.querySelector("#toad-token-status");

    dialog.querySelector("#toad-close").addEventListener("click", function () {
      dialog.close();
    });
    dialog.addEventListener("click", function (event) {
      if (event.target === dialog) dialog.close();
    });
    dialog.addEventListener("change", onCustomizeChange);
    wireCarousel(dialog);

    dialog.querySelector("#toad-apply-spawn").addEventListener("click", function () {
      var spawned = Boolean(document.getElementById("oneko"));
      if (spawned) {
        stop();
        document.documentElement.dataset.toad = "off";
        try { localStorage.setItem("toad-companion", "off"); } catch (e) {}
        var toggle = document.getElementById("toad-toggle");
        if (toggle) {
          toggle.setAttribute("aria-pressed", "false");
          toggle.setAttribute("aria-label", "Show the cursor toad");
        }
      } else {
        document.documentElement.dataset.toad = "on";
        try { localStorage.setItem("toad-companion", "on"); } catch (e) {}
        var toggleOn = document.getElementById("toad-toggle");
        if (toggleOn) {
          toggleOn.setAttribute("aria-pressed", "true");
          toggleOn.setAttribute("aria-label", "Hide the cursor toad");
        }
        start();
      }
      updateSpawnButton();
      updateCoverflowTransforms();
      updateSummary();
    });

    dialog.querySelector("#toad-open-traits").addEventListener("click", function () {
      syncTraitRows();
      var sheet = dialog.querySelector("#toad-traits-sheet");
      if (sheet.showModal) sheet.showModal();
      else sheet.setAttribute("open", "");
    });
    dialog.querySelector("#toad-open-token").addEventListener("click", function () {
      var sheet = dialog.querySelector("#toad-token-sheet");
      if (sheet.showModal) sheet.showModal();
      else sheet.setAttribute("open", "");
    });
    dialog.querySelector("#toad-randomize").addEventListener("click", function () {
      randomizeCompanion();
    });
    dialog.querySelector("#toad-token-go").addEventListener("click", function () {
      var id = Number(dialog.querySelector("#toad-token").value);
      applyToken(id);
    });
    dialog.querySelector("#toad-token-form").addEventListener("submit", function (event) {
      event.preventDefault();
      var id = Number(dialog.querySelector("#toad-token").value);
      applyToken(id);
    });

    ["toad-traits-sheet", "toad-token-sheet"].forEach(function (id) {
      var sheet = dialog.querySelector("#" + id);
      sheet.addEventListener("click", function (event) {
        if (event.target === sheet) sheet.close();
      });
    });

    syncPanel();
    return dialog;
  }

  function updateSpawnButton() {
    if (!panelEl) return;
    var btn = panelEl.querySelector("#toad-apply-spawn");
    if (!btn) return;
    if (document.getElementById("oneko")) {
      btn.innerHTML = '<span aria-hidden="true">✕</span> Send back';
    } else {
      btn.innerHTML = '<span aria-hidden="true">▷</span> Spawn';
    }
  }

  function gifBgTitle() {
    for (var i = 0; i < GIF_BACKGROUNDS.length; i++) {
      if (GIF_BACKGROUNDS[i].id === gifBg) return GIF_BACKGROUNDS[i].title;
    }
    return "Dark";
  }

  function updateSummary() {
    if (!panelEl) return;
    var nameEl = panelEl.querySelector("#toad-coverflow-name");
    if (!nameEl) return;
    var companion = readCompanion();
    var parts = [];
    if (listedToken) parts.push("#" + listedToken);
    parts.push(companion.name);
    var eyes = readEyes();
    var mouth = readMouth();
    var accI = readAccI();
    var accII = readAccII();
    var head = readHead();
    var clothes = readClothes();
    if (eyes.id !== "none") parts.push(eyes.name);
    if (mouth.id !== "none") parts.push(mouth.name);
    if (accI.id !== "none") parts.push(accI.name);
    if (accII.id !== "none") parts.push(accII.name);
    if (head.id !== "none") parts.push(head.name);
    if (clothes.id !== "none") parts.push(clothes.name);
    parts.push(gifBgTitle());
    if (document.getElementById("oneko")) parts.push("following");
    nameEl.textContent = parts.join(" · ");
  }

  function randomizeCompanion() {
    if (tokenStatusEl) tokenStatusEl.textContent = "Randomizing…";
    loadTokens()
      .then(function (rows) {
        var tries = 0;
        while (tries < 160) {
          tries += 1;
          var id = 1 + Math.floor(Math.random() * 6969);
          var row = rows[id - 1];
          if (!row) continue;
          var body = resolveBodyName(row.Body);
          var found = false;
          for (var i = 0; i < LEN; i++) if (COMPANIONS[i].id === body) found = true;
          if (!found) continue;
          applyToken(id);
          return;
        }
        if (tokenStatusEl) tokenStatusEl.textContent = "Could not find a complete token yet";
      })
      .catch(function () {
        if (tokenStatusEl) tokenStatusEl.textContent = "Could not load metadata";
      });
  }

  function wireCarousel(dialog) {
    if (carouselWired) return;
    carouselWired = true;
    var stage = dialog.querySelector("#toad-coverflow");
    dialog.querySelector("#toad-prev").addEventListener("click", function () {
      stepCarousel(-1);
    });
    dialog.querySelector("#toad-next").addEventListener("click", function () {
      stepCarousel(1);
    });
    stage.addEventListener("pointerdown", onPointerDown);
    stage.addEventListener("pointermove", onPointerMove);
    stage.addEventListener("pointerup", onPointerUp);
    stage.addEventListener("pointercancel", onPointerUp);
  }

  function commitBody(id, opts) {
    opts = opts || {};
    listedToken = null;
    var nextAcc = accessoryIIForCompanion(readAccII().id, id);
    storageSet(KEYS.accII, nextAcc);
    storageSet(KEYS.companion, id);
    if (document.getElementById("oneko")) emitLayers();
    if (!opts.skipSync) syncPanel();
    else {
      renderCoverflow();
      updateSummary();
    }
  }

  function applySpin(next, rattling) {
    spinRef = next;
    spin = next;
    var slot = wrap(Math.round(next));
    slotRef = slot;
    updateCoverflowTransforms();
  }

  function stopCoast() {
    if (coastRaf != null) {
      cancelAnimationFrame(coastRaf);
      coastRaf = null;
    }
  }

  function snapTo(value) {
    var index = Math.round(wrap(value)) % LEN;
    applySpin(index);
    commitBody(COMPANIONS[index].id, { skipSync: false });
    requestAnimationFrame(function () {
      live = false;
    });
  }

  function startCoast(velocity) {
    stopCoast();
    live = true;
    var v = velocity;
    var last = performance.now();
    function tick(now) {
      var dt = Math.min(32, now - last);
      last = now;
      v *= Math.exp(-0.0062 * dt);
      var target = Math.round(spinRef);
      if (Math.abs(v) < 0.005) {
        var pull = target - spinRef;
        spinRef += pull * (1 - Math.exp(-0.02 * dt));
        v *= 0.55;
      } else {
        spinRef += v * dt;
      }
      applySpin(spinRef, true);
      var near = Math.abs(spinRef - target) < 0.02;
      if (Math.abs(v) < 0.0012 && near) {
        snapTo(spinRef);
        coastRaf = null;
        return;
      }
      coastRaf = requestAnimationFrame(tick);
    }
    coastRaf = requestAnimationFrame(tick);
  }

  function stepCarousel(delta) {
    if (!delta) return;
    stopCoast();
    var next = wrap(Math.round(spinRef) + delta);
    applySpin(next, true);
    live = false;
    commitBody(COMPANIONS[next].id);
  }

  function pickCompanion(id) {
    var index = companionIndex(id);
    stopCoast();
    var next = wrap(Math.round(spinRef) + shortest(spinRef, index));
    spinRef = next;
    spin = next;
    live = false;
    commitBody(id);
  }

  function onPointerDown(event) {
    stopCoast();
    var now = event.timeStamp;
    var tile = Math.max(56, event.currentTarget.clientWidth * 0.2);
    drag = {
      x: event.clientX,
      lastX: event.clientX,
      lastT: now,
      vx: 0,
      origin: spinRef,
      active: true,
      locked: false,
      tile: tile,
    };
    live = true;
  }

  function onPointerMove(event) {
    if (!drag.active) return;
    var now = event.timeStamp;
    var dt = now - drag.lastT;
    if (dt > 0) drag.vx = (event.clientX - drag.lastX) / dt;
    drag.lastX = event.clientX;
    drag.lastT = now;
    var delta = event.clientX - drag.x;
    if (!drag.locked && Math.abs(delta) > 8) {
      drag.locked = true;
      try {
        event.currentTarget.setPointerCapture(event.pointerId);
      } catch (e) {}
    }
    if (!drag.locked) return;
    applySpin(drag.origin - delta / drag.tile, true);
  }

  function onPointerUp() {
    if (!drag.active) return;
    var now = performance.now();
    var stale = now - drag.lastT > 80;
    var vx = stale ? 0 : drag.vx;
    var wasLocked = drag.locked;
    drag.active = false;
    if (!wasLocked) {
      live = false;
      return;
    }
    var velocity = -vx / drag.tile;
    if (Math.abs(velocity) < 0.0015) snapTo(spinRef);
    else startCoast(velocity);
    window.setTimeout(function () {
      drag.locked = false;
    }, 0);
  }

  function onTileClick(id, index) {
    if (drag.locked) return;
    var next = wrap(Math.round(spinRef) + shortest(spinRef, index));
    spinRef = next;
    spin = next;
    commitBody(id);
  }


  function loadImage(url) {
    return new Promise(function (resolve, reject) {
      var img = new Image();
      img.crossOrigin = "anonymous";
      img.onload = function () { resolve(img); };
      img.onerror = function () { reject(new Error("bg")); };
      img.src = url;
    });
  }

  function nearestCoverDataUrl(img, destW, destH) {
    var scale = Math.max(destW / img.naturalWidth, destH / img.naturalHeight);
    var w = Math.max(1, Math.round(img.naturalWidth * scale));
    var h = Math.max(1, Math.round(img.naturalHeight * scale));
    var src = document.createElement("canvas");
    src.width = img.naturalWidth;
    src.height = img.naturalHeight;
    var sctx = src.getContext("2d", { willReadFrequently: true });
    if (!sctx) return "";
    sctx.imageSmoothingEnabled = false;
    sctx.drawImage(img, 0, 0);
    var srcData = sctx.getImageData(0, 0, src.width, src.height);
    var scaled = document.createElement("canvas");
    scaled.width = w;
    scaled.height = h;
    var xctx = scaled.getContext("2d");
    if (!xctx) return "";
    var out = xctx.createImageData(w, h);
    var sw = src.width;
    var sh = src.height;
    for (var y = 0; y < h; y++) {
      var sy = Math.min(sh - 1, Math.floor((y / h) * sh));
      for (var x = 0; x < w; x++) {
        var sx = Math.min(sw - 1, Math.floor((x / w) * sw));
        var si = (sy * sw + sx) * 4;
        var di = (y * w + x) * 4;
        out.data[di] = srcData.data[si];
        out.data[di + 1] = srcData.data[si + 1];
        out.data[di + 2] = srcData.data[si + 2];
        out.data[di + 3] = srcData.data[si + 3];
      }
    }
    xctx.putImageData(out, 0, 0);
    var canvas = document.createElement("canvas");
    canvas.width = destW;
    canvas.height = destH;
    var ctx = canvas.getContext("2d");
    if (!ctx) return "";
    ctx.imageSmoothingEnabled = false;
    var ox = Math.max(0, Math.floor((w - destW) / 2));
    var oy = Math.max(0, Math.floor((h - destH) / 2));
    ctx.drawImage(scaled, -ox, -oy);
    return canvas.toDataURL("image/png");
  }

  function refreshTileBackgrounds() {
    var job = ++tileBgJob;
    var file = abs("/backgrounds/" + gifBg + ".png");
    var stage = panelEl && panelEl.querySelector("#toad-coverflow");
    var dpr = Math.max(1, Math.min(3, window.devicePixelRatio || 1));
    var destW = Math.round(128 * dpr);
    var destH = Math.round(160 * dpr);
    loadImage(file)
      .then(function (img) {
        if (job !== tileBgJob) return;
        tileBgUrl = nearestCoverDataUrl(img, destW, destH) || file;
        applyTileBgUrl(tileBgUrl);
      })
      .catch(function () {
        if (job !== tileBgJob) return;
        tileBgUrl = file;
        applyTileBgUrl(tileBgUrl);
      });
  }

  function applyTileBgUrl(url) {
    if (!panelEl || !url) return;
    var stage = panelEl.querySelector("#toad-coverflow");
    if (!stage) return;
    Array.prototype.forEach.call(stage.querySelectorAll(".coverflow-item"), function (btn) {
      btn.style.backgroundImage = 'url("' + url + '")';
      btn.style.backgroundSize = "cover";
      btn.style.backgroundPosition = "center";
      btn.style.backgroundRepeat = "no-repeat";
      var img = btn.querySelector(".coverflow-bg");
      if (img) {
        img.hidden = true;
        img.removeAttribute("src");
      }
    });
  }

  function ensureCoverflowItems() {
    if (!panelEl) return null;
    var stage = panelEl.querySelector("#toad-coverflow");
    if (!stage) return null;
    if (stage.dataset.ready === "1" && stage.children.length === LEN) return stage;
    var html = "";
    for (var index = 0; index < LEN; index++) {
      var companion = COMPANIONS[index];
      html +=
        '<button type="button" class="coverflow-item" data-id="' +
        companion.id +
        '" data-index="' +
        index +
        '" tabindex="-1" aria-label="Select ' +
        companion.name +
        '">' +
        '<div class="companion-idle"></div>' +
        "</button>";
    }
    stage.innerHTML = html;
    stage.dataset.ready = "1";
    Array.prototype.forEach.call(stage.querySelectorAll(".coverflow-item"), function (btn) {
      btn.addEventListener("click", function () {
        onTileClick(btn.getAttribute("data-id"), Number(btn.getAttribute("data-index")));
      });
    });
    if (tileBgUrl) applyTileBgUrl(tileBgUrl);
    else refreshTileBackgrounds();
    return stage;
  }

  function updateCoverflowTransforms() {
    if (!panelEl) return;
    var stage = ensureCoverflowItems();
    var nameEl = panelEl.querySelector("#toad-coverflow-name");
    if (!stage) return;
    var activeIndex = wrap(spin);
    var selectedId = COMPANIONS[Math.round(wrap(spinRef)) % LEN].id;
    var spawned = Boolean(document.getElementById("oneko"));
    var buttons = stage.querySelectorAll(".coverflow-item");
    for (var index = 0; index < buttons.length; index++) {
      var btn = buttons[index];
      var companion = COMPANIONS[index];
      var offset = index - activeIndex;
      if (offset > LEN / 2) offset -= LEN;
      if (offset < -LEN / 2) offset += LEN;
      var absOff = Math.abs(offset);
      var dir = Math.sign(offset) || 0;
      var x = offset * (reducedMotion ? 70 : 54);
      var z = absOff < 0.08 ? 48 : -absOff * 70;
      var rot = reducedMotion ? 0 : dir * -34 * Math.min(1, absOff);
      var scale = Math.max(0.64, 1.08 - absOff * 0.18);
      var opacity = absOff > 2.2 ? 0 : absOff < 0.12 ? 1 : 0.78;
      var active = absOff < 0.45;
      btn.classList.toggle("is-active", Boolean(active && !(spawned && companion.id === selectedId)));
      btn.classList.toggle("is-spawned", Boolean(spawned && companion.id === selectedId));
      btn.tabIndex = active ? 0 : -1;
      btn.disabled = absOff > 2.2;
      btn.style.transform =
        "translate(-50%, -50%) translateX(" +
        x +
        "%) translateZ(" +
        z +
        "px) rotateY(" +
        rot +
        "deg) scale(" +
        scale +
        ")";
      btn.style.zIndex = String(20 - Math.round(absOff));
      btn.style.opacity = String(opacity);
      btn.style.transition = live || absOff > 2.2 ? "none" : "";
      var sprite = btn.querySelector(".companion-idle");
      if (sprite) sprite.classList.toggle("is-playing", active);
    }
    updateSummary();
  }

  function refreshCoverflowLayers() {
    if (!panelEl) return;
    var stage = ensureCoverflowItems();
    if (!stage) return;
    var buttons = stage.querySelectorAll(".coverflow-item");
    for (var index = 0; index < buttons.length; index++) {
      var sprite = buttons[index].querySelector(".companion-idle");
      if (sprite) sprite.style.backgroundImage = tileLayers(COMPANIONS[index]);
    }
  }

  function renderCoverflow() {
    updateCoverflowTransforms();
    refreshCoverflowLayers();
  }

  function row(label, controlHtml) {
    return '<div class="toad-row"><span>' + label + "</span>" + controlHtml + "</div>";
  }

  function selectControl(id, html) {
    return '<select id="' + id + '" class="toad-select">' + html + "</select>";
  }

  function syncTraitRows() {
    if (!panelEl) return;
    var rows = panelEl.querySelector("#toad-rows");
    if (!rows) return;
    var companion = readCompanion();
    var mouthy = boneMouthOn();
    var mouthTrait = readMouth().id !== "none";

    rows.innerHTML =
      row("Eyes", selectControl("toad-eyes", optionHtml(CATALOG.eyes, readEyes().id, function (item, cid) {
        return eyesThumb(item, cid, mouthy);
      }))) +
      row("Mouth", selectControl("toad-mouth", optionHtml(CATALOG.mouths, readMouth().id, function (item, cid) {
        return mouthThumb(item, cid);
      }))) +
      row("Accessory I", selectControl("toad-acci", optionHtml(CATALOG.accessoryI, readAccI().id, function (item, cid) {
        return accessoryIThumb(item, cid, mouthy);
      }))) +
      row("Accessory II", selectControl("toad-accii", optionHtml(CATALOG.accessoryII, readAccII().id, function (item, cid) {
        return accessoryIIThumb(item, cid, mouthTrait);
      }))) +
      row("Head", selectControl("toad-head", optionHtml(CATALOG.heads, readHead().id, function (item, cid) {
        return headThumb(item, cid, mouthy);
      }))) +
      row("Clothes", selectControl("toad-clothes", optionHtml(CATALOG.clothes, readClothes().id, function (item) {
        return clothesThumb(item);
      }))) +
      row("Background", selectControl("toad-gifbg", GIF_BACKGROUNDS.map(function (item) {
        return '<option value="' + item.id + '"' + (item.id === gifBg ? " selected" : "") + ">" + item.title + "</option>";
      }).join(""))) +
      row("Size", selectControl("toad-size", CATALOG.sizes.map(function (px) {
        return '<option value="' + px + '"' + (px === readSize() ? " selected" : "") + ">" + px + "px</option>";
      }).join(""))) +
      row("Speed", selectControl("toad-speed", CATALOG.speeds.map(function (item) {
        return '<option value="' + item.delay + '"' + (item.delay === readSpeed() ? " selected" : "") + ">" + item.label + "</option>";
      }).join("")));
  }

  function syncPanel() {
    if (!panelEl) return;
    var companion = readCompanion();
    var index = companionIndex(companion.id);
    spinRef = index;
    spin = index;
    slotRef = index;
    syncTraitRows();
    renderCoverflow();
    if (!tileBgUrl) refreshTileBackgrounds();
    else applyTileBgUrl(tileBgUrl);
    updateSpawnButton();
    updateSummary();
  }

  function onCustomizeChange(event) {
    var el = event.target;
    if (!el || !el.id) return;
    if (el.id === "toad-gifbg") {
      gifBg = el.value;
      refreshTileBackgrounds();
      updateSummary();
      return;
    }
    var map = {
      "toad-eyes": KEYS.eyes,
      "toad-mouth": KEYS.mouth,
      "toad-acci": KEYS.accI,
      "toad-accii": KEYS.accII,
      "toad-head": KEYS.head,
      "toad-clothes": KEYS.clothes,
      "toad-size": KEYS.size,
      "toad-speed": KEYS.speed,
    };
    var key = map[el.id];
    if (!key) return;
    var value = el.value;
    if (key === KEYS.mouth || key === KEYS.accII) {
      storageSet(key, value);
      if (document.getElementById("oneko")) emitLayers();
      syncTraitRows();
      renderCoverflow();
      updateSummary();
      return;
    }
    if (key === KEYS.size || key === KEYS.speed) {
      storageSet(key, String(value));
      if (document.getElementById("oneko")) {
        if (key === KEYS.size) window.dispatchEvent(new CustomEvent("nekoadz:size", { detail: Number(value) }));
        else window.dispatchEvent(new CustomEvent("nekoadz:speed", { detail: Number(value) }));
      }
      return;
    }
    setTrait(key, value);
    renderCoverflow();
    updateSummary();
  }

  function byName(list, name, fallback) {
    if (!name) return fallback;
    var key = String(name).toLowerCase();
    for (var i = 0; i < list.length; i++) {
      if (list[i].name.toLowerCase() === key) return list[i];
    }
    return fallback;
  }

  var BODY_ALIASES = {
    bones: "bone",
    "blood bones": "blood-bone",
    "ghost bones": "ghost-bone",
    "blue cat": "cat-blue",
    "gremplin blue": "gremplin-a",
    "gremplin green": "gremplin-b",
    "big ghost": "big-ghost",
  };

  function resolveBodyName(name) {
    if (!name) return CATALOG.companions[0].id;
    var alias = BODY_ALIASES[String(name).toLowerCase()];
    if (alias) return alias;
    return byName(CATALOG.companions, name, CATALOG.companions[0]).id;
  }

  function loadTokens() {
    if (tokenCache) return Promise.resolve(tokenCache);
    return fetch(CDN + "/tokens.json?v=portfolio")
      .then(function (res) {
        if (!res.ok) throw new Error("Could not load token metadata");
        return res.json();
      })
      .then(function (rows) {
        tokenCache = rows;
        return rows;
      });
  }

  function applyToken(id) {
    id = Math.max(1, Math.min(6969, Math.floor(Number(id) || 1)));
    if (panelEl) panelEl.querySelector("#toad-token").value = String(id);
    if (tokenStatusEl) tokenStatusEl.textContent = "Loading #" + id + "…";
    loadTokens()
      .then(function (rows) {
        var row = rows[id - 1];
        if (!row) throw new Error("Missing token");
        var body = resolveBodyName(row.Body);
        var eyes = byName(CATALOG.eyes, row.Eyes, CATALOG.eyes[0]).id;
        var mouth = byName(CATALOG.mouths, row.Mouth, CATALOG.mouths[0]).id;
        var accI = byName(CATALOG.accessoryI, row["Accessory I"], CATALOG.accessoryI[0]).id;
        var accII = byName(CATALOG.accessoryII, row["Accessory II"], CATALOG.accessoryII[0]).id;
        accII = accessoryIIForCompanion(accII, body);
        var head = byName(CATALOG.heads, row.Head, CATALOG.heads[0]).id;
        var clothes = byName(CATALOG.clothes, row.Clothes, CATALOG.clothes[0]).id;
        storageSet(KEYS.companion, body);
        storageSet(KEYS.eyes, eyes);
        storageSet(KEYS.mouth, mouth);
        storageSet(KEYS.accI, accI);
        storageSet(KEYS.accII, accII);
        storageSet(KEYS.head, head);
        storageSet(KEYS.clothes, clothes);
        listedToken = id;
        var bgName = row.Background || "";
        var bgKey = String(bgName).toLowerCase().replace(/[_-]+/g, " ").trim();
        for (var bi = 0; bi < GIF_BACKGROUNDS.length; bi++) {
          if (GIF_BACKGROUNDS[bi].id === bgKey || GIF_BACKGROUNDS[bi].title.toLowerCase() === bgKey) {
            gifBg = GIF_BACKGROUNDS[bi].id;
            break;
          }
        }
        if (document.getElementById("oneko")) emitLayers();
        tileBgUrl = "";
        syncPanel();
        refreshTileBackgrounds();
        if (tokenStatusEl) tokenStatusEl.textContent = "#" + id + " loaded";
        var tokenSheet = panelEl && panelEl.querySelector("#toad-token-sheet");
        if (tokenSheet && tokenSheet.open) tokenSheet.close();
      })
      .catch(function (err) {
        if (tokenStatusEl) tokenStatusEl.textContent = err.message || "Could not load token";
      });
  }

  function openCustomize() {
    var dialog = buildPanel();
    syncPanel();
    if (typeof dialog.showModal === "function") dialog.showModal();
    else dialog.setAttribute("open", "");
  }

  window.onekoCompanion = {
    start: start,
    stop: stop,
    openCustomize: openCustomize,
    layers: layers,
  };
})();
