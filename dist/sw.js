/* Generated from the Offline Reliability Kit principles: one worker, verified atomic
   core, cache-first play, bounded network probes, explicit save-before-update. */
const APP_ID = 'ls-majong';
const BUILD_ID = '1.2.0-01cdfd52ac0ee4d5';
const VERSION = '1.2.0';
const FILES = [{"path":"/assets/garden-portrait.svg","sha256":"71812dc4f7ce4a23d0437ca18cd3c73d1e8d7358bf66afd24fa8ab66482d70ef","bytes":3686},{"path":"/assets/garden.svg","sha256":"130a1c90aba5682fd7abe7810cf3095743f2a3d9f03a73fb985347e791a0dc5b","bytes":2965},{"path":"/assets/modern/alien-monster.webp","sha256":"bcf3dd0f5a3fd1f24dbf4ad57ba3483ab33f95dda79d15c3e569cee807652a13","bytes":7222},{"path":"/assets/modern/anchor.webp","sha256":"af7a157c16931e700b7caf423a9a53ff1b1a54ea9f6a5ebeabd868ebaf6b3db4","bytes":5376},{"path":"/assets/modern/avocado.webp","sha256":"a76cf5528961fb30da1cd5ac1b6c6dd9e5ae2771fef44a9afca08708f587f49b","bytes":6734},{"path":"/assets/modern/black-cat.webp","sha256":"165dc54cc0e0397bad0a2bc3b152553ac2c4116179584097903663eb69b73a84","bytes":10320},{"path":"/assets/modern/cactus.webp","sha256":"51b732847f4069db454c5f10df3a865ffc40c1bd252094ed315f6b06969c091f","bytes":9626},{"path":"/assets/modern/cherries.webp","sha256":"f4ed7517ef18f152eb9c062cab2d1f3d7fc4b18779098c442cc0cfed17800de0","bytes":7038},{"path":"/assets/modern/crescent-moon.webp","sha256":"c6ec8cbafa8dfa99b4f414431ca1f6da4a82cdb88c5950f2ce9f03ec4135f56b","bytes":4686},{"path":"/assets/modern/crown.webp","sha256":"e0629e2f4b3a81c0d29cff83124118db97b04af05defe9a314ffdbc39e6a3eb3","bytes":5764},{"path":"/assets/modern/crystal-ball.webp","sha256":"a627aacb7b8adc8d05fa91c27f503848596866666871023a51aaef0a5a08003d","bytes":5004},{"path":"/assets/modern/doughnut.webp","sha256":"161f2294eb10d0c9d7e3e18ea20c3527c142b18db17f7810055cf27ba2839c6d","bytes":7004},{"path":"/assets/modern/fire.webp","sha256":"778cd239d77f368f60fd168aaed895b20d19fa084cbcfde21720f9a28d3f2b47","bytes":6570},{"path":"/assets/modern/four-leaf-clover.webp","sha256":"60603c4665c95f142f67480677e32934954b074ec23125ec919cecceb9ec1050","bytes":7234},{"path":"/assets/modern/gem-stone.webp","sha256":"1c4245ab4b209c5b00cd6a20871808f1df837285bdaf8445d88d485d3049bfb4","bytes":4958},{"path":"/assets/modern/guitar.webp","sha256":"d0a014a7816b28c25d9fa6596be9335789bb7efc3ab7c2dd8bf57de95b171957","bytes":5816},{"path":"/assets/modern/hamburger.webp","sha256":"aa69b37a327991f83d233b0e60dbc393371b3c262839b85e5ffb737547b6ee40","bytes":5144},{"path":"/assets/modern/high-voltage.webp","sha256":"1f7b080f75cbbfc5abad6fdc2755d7405d85999011217afb17eeb117f7e2c713","bytes":2984},{"path":"/assets/modern/jack-o-lantern.webp","sha256":"6e3d93d460737f54840368ce740ecc387e62503bfb3b6337a2047fd78478a27f","bytes":8046},{"path":"/assets/modern/mushroom.webp","sha256":"5e37fd10b18e1c41b4717e7d79ac3780b14107f8825d639f663065cb8073eb5b","bytes":4132},{"path":"/assets/modern/octopus.webp","sha256":"62b4c842d27bce8424280e89f68656bf637c0f6d4fdd352d25baa823c731b4f4","bytes":5778},{"path":"/assets/modern/old-key.webp","sha256":"df37a078abd1ae03c5f6f4a82edef7ae639ce1661eb13dbead28c789778d9006","bytes":6668},{"path":"/assets/modern/pineapple.webp","sha256":"d5c38247ad294275af6bdcbefb26a8ed7d885e917dbde6ad09dc7ca4f5033799","bytes":5826},{"path":"/assets/modern/pizza.webp","sha256":"e3ed34e01a79e5b8788e2f6669b7f05340073b261cb31508cc82620a17f938c5","bytes":5146},{"path":"/assets/modern/rainbow.webp","sha256":"e900fcf5015f6f789e7f755a763578a009f9e5d1df3ec9174e8060317b49db6a","bytes":6014},{"path":"/assets/modern/ringed-planet.webp","sha256":"422d27a23a4d4fadb827a9ec181fcd573feb5a7320ceb92277c84fc613dfb432","bytes":6256},{"path":"/assets/modern/robot.webp","sha256":"a57d822a62ad7e7e53369b1d1c9a0ac395d2a666fea825ca61b2544b2c7d4ab7","bytes":5958},{"path":"/assets/modern/rocket.webp","sha256":"e8b8af9c8c7c4345a1c0ffd90d3b8a3556ec99478802c598c43e03085c845c63","bytes":6132},{"path":"/assets/modern/sailboat.webp","sha256":"7147813c89cfd8606a7130a77c1c604b272b360f5e84091c624b2d4c1a8f8aee","bytes":3930},{"path":"/assets/modern/skull.webp","sha256":"6cada5c7a2b1b6860c240432caaa6f4274ba109e985a5d2cd3947272138c60cb","bytes":5894},{"path":"/assets/modern/snowflake.webp","sha256":"90c7486ef2f2936d05fdd6bf6fd7d449529f9e39f1a0aa9478cbc40513717adb","bytes":9976},{"path":"/assets/modern/soft-ice-cream.webp","sha256":"ed5504fc203cff35c4ce8141a9ae266901a5626c1d7228d8c07b9734dbd23939","bytes":4364},{"path":"/assets/modern/strawberry.webp","sha256":"63181d0ded3eb10f5836499c01f3f415df9c1afb6962eff1c8c152d6e8aae7ae","bytes":5552},{"path":"/assets/modern/sunflower.webp","sha256":"f7e74ef17b223c203024bc8b2c74b4338d7d66ce37936586a65792f23839cea8","bytes":6962},{"path":"/assets/modern/trophy.webp","sha256":"de483928c5aa7778ced76448b56ee97b58c6e017749acae609f7cd4b9c2a1fe8","bytes":4996},{"path":"/assets/modern/tropical-fish.webp","sha256":"0503f22536302767e1b3be2dc4c6fa9df73d5257bff1e0418d2a9dab91473de0","bytes":5186},{"path":"/assets/modern/watermelon.webp","sha256":"542f87286c2ff695589deb1cc3ed3bca28049660832f1656936eded9ffb44c03","bytes":6198},{"path":"/assets/modern/witch-hat.webp","sha256":"d65bb1bcb3d3d7b4db063260ca8d658c8d701633e6541b694ed8e970d197cbf9","bytes":5454},{"path":"/assets/music/otjanbird-pt-ii.mp3","sha256":"23546f80257709ff63a59cfb4a33dc8016a24087f4c9a5470692cee3889d0049","bytes":4701975},{"path":"/assets/patterns/arches.svg","sha256":"d1465abb2930e802545294b782bb9feb735435264e23a2e5104e356af04c2448","bytes":470},{"path":"/assets/patterns/bloom.svg","sha256":"5ef65b9f894aca33233212bd270d7dceeca07529f5a90d56613eb7dc365454dc","bytes":1065},{"path":"/assets/patterns/bricks.svg","sha256":"d1898f520c486b0d838c4be1541432cae9ff29d875b7f7d00abcb593197a8062","bytes":1263},{"path":"/assets/patterns/checks.svg","sha256":"afdff7f0890273ed2fdf53aceee243a3bb2db16cca0ad9e5946e02bedc101bd4","bytes":639},{"path":"/assets/patterns/chevrons.svg","sha256":"542afe4fe00d96e4c6b844bc5c6e87623a451c68395ab962af42aff9dfda5535","bytes":550},{"path":"/assets/patterns/cross.svg","sha256":"926e044ab0e98ef61827dde7bfa0771ea4714442d28e6ec4852ace7aff8eef96","bytes":374},{"path":"/assets/patterns/diamonds.svg","sha256":"005ce875c550f3f305850910f6f13bd2eb133d0c0ceaec248ac42176092878e2","bytes":400},{"path":"/assets/patterns/dots.svg","sha256":"c99716f3f928404d516914e5e54f63bd2336b8a35cc55849904efaa8f73c3984","bytes":792},{"path":"/assets/patterns/drops.svg","sha256":"beec77cf057f3c2c9976d74eb87fc59c829ef359b3d786fb6de133a6a8b360fe","bytes":499},{"path":"/assets/patterns/eye.svg","sha256":"f34f96923d87d1f0e8ef095752c659bf07561daf9875785913318a6e4f8818a7","bytes":395},{"path":"/assets/patterns/fans.svg","sha256":"1cd0ae36f443f581f97ded2a65413531bfbd0cd7f064d5df2df3fb2e158db50c","bytes":467},{"path":"/assets/patterns/frames.svg","sha256":"383f3603318d419465030f5c33f87abd7f7756c06840f8923a5c2a3a34018882","bytes":443},{"path":"/assets/patterns/half-moons.svg","sha256":"21a18c4a3909ebc2495b7e386a37766b72e4e0b6934f16f7cb5bddbbd6b2ae19","bytes":347},{"path":"/assets/patterns/heart.svg","sha256":"b73d3f36326420d1c1f511c1826b7518458a500caafd6bcbc7875b85ffa27a1d","bytes":499},{"path":"/assets/patterns/honeycomb.svg","sha256":"de7ef0b93a7f168da51541ebea42e0efd6072114686cc476d4da87feaacf28e2","bytes":945},{"path":"/assets/patterns/hourglass.svg","sha256":"4c8cd98e40577895aa16fec4bd0518e835d3f4bed9f8081e031ec9b562996ea3","bytes":348},{"path":"/assets/patterns/leaves.svg","sha256":"c2d3e57c8b84f01501bc211618a472e8c61e2d1fb6524f0a9d739e58e0baa008","bytes":494},{"path":"/assets/patterns/mountains.svg","sha256":"a8d9f78cae17e7fb3216a34726e8b346afe9b2faadc465e593d8a9fe89b57596","bytes":443},{"path":"/assets/patterns/petals.svg","sha256":"0cbadc710b4a849b93938033497d73d047f8b1ef017fec1e487f8e5a562acfb4","bytes":714},{"path":"/assets/patterns/phases.svg","sha256":"fbb56e59e56bb7b2677c1dce0c86651859000d3230febcd5dc706130a3cb139e","bytes":480},{"path":"/assets/patterns/pills.svg","sha256":"5afed7b324c74585152e7798050565716d4ecbaab1ba382564d2a4e870f2da0b","bytes":442},{"path":"/assets/patterns/pinwheel.svg","sha256":"7d929b13ba4c77b091de68c9ee3bbc504d53bf7509d2c250f4990d545a5a6e37","bytes":564},{"path":"/assets/patterns/pluses.svg","sha256":"baa2eb0b50089deb289efd7814d55859fe55184c644d0f2051dc7b9366b31364","bytes":634},{"path":"/assets/patterns/quarters.svg","sha256":"0db8b50faf735c4d1fe0e96f159e2af9991a59f4664ef1743ff4ad912b24a070","bytes":471},{"path":"/assets/patterns/rings.svg","sha256":"301d122011d666adee41b87c2be5e260e841a255a7ff965a3e902096db1183f3","bytes":403},{"path":"/assets/patterns/scales.svg","sha256":"6913f9276ff5f8bbbdce125a7f2f69d7f2bcbdd18a27b588e6b8f21f2caf6ad8","bytes":2113},{"path":"/assets/patterns/slant.svg","sha256":"caacd598b3de25bfae4711137ee7c38b1392530f3ff427ab5bb6c6d149ae08f8","bytes":589},{"path":"/assets/patterns/spiral.svg","sha256":"e3111ba0d893168c004cab1c87d87b32be842f59443ebb33bc7cf5603391b1aa","bytes":384},{"path":"/assets/patterns/star.svg","sha256":"4b734579047632b1e584fed51080ba48cf0c86ff94bfd1a724429cc9f7ff1325","bytes":540},{"path":"/assets/patterns/stripes.svg","sha256":"d34261885cdaf3e5a8184aad67d8a3e0cccac5aee83860d40085479ffbcec98f","bytes":502},{"path":"/assets/patterns/sunburst.svg","sha256":"4d9a6f498bace95280c24cdea5fe47ec22404df53e3bf13821efcf0ce28fb657","bytes":1356},{"path":"/assets/patterns/sunrise.svg","sha256":"9b0b43781d1c78286c8bbfec38386448330750b8dd9e47a6619a838740fcd0c4","bytes":871},{"path":"/assets/patterns/target.svg","sha256":"8bafa55d6d323be269a27b498ac2d756dc9629d3c7627aa24a5392c793458ca5","bytes":433},{"path":"/assets/patterns/triangles.svg","sha256":"f0dbf7cdfd85015c2dbb3d267f7d489f62b312a15cfb776596a1cff2a1fb93b4","bytes":518},{"path":"/assets/patterns/waves.svg","sha256":"b839b6fd94fa0b3ac8903b5c87d5365acc3a1636d2971e5094e610feffcfe66a","bytes":607},{"path":"/assets/patterns/zigzag.svg","sha256":"95c09b4e5f9252fb1693a1eb103da3479fb14216f14f798cb0669bbd814b3501","bytes":552},{"path":"/assets/scenes/autumn.webp","sha256":"129fa10a5b6aa953a126ee415082cf028d80e09163e5e9925bf0dbeac5e7e25e","bytes":22210},{"path":"/assets/scenes/bonfire-night.webp","sha256":"ebf8fea28240f38c63d329c25b190396ad2640e0725aa344c1119c45639f934b","bytes":13048},{"path":"/assets/scenes/christmas.webp","sha256":"d123be96672bfb49bf0b604a3f637553fe35b90b7dd1a5cdf373d993f5194506","bytes":34328},{"path":"/assets/scenes/easter-st-georges.webp","sha256":"76076d877c6833233d314305cf53c6dd973dc06cdeb4ba3533ca96dc6b433338","bytes":22956},{"path":"/assets/scenes/easter.webp","sha256":"509a90a07bb61ef670ac5c25aa90d2c46d9610186e9875604a6f326e7e1ecf3f","bytes":25360},{"path":"/assets/scenes/halloween.webp","sha256":"bed40d314a0de2e19611f5ab5301ac9ba23d029e16e061aa1525738336b4b723","bytes":26562},{"path":"/assets/scenes/harvest-home.webp","sha256":"20068045fa1e24477f9dd41bf68b9c94d0cd09aafae6934230c253fdd6ad71ce","bytes":31020},{"path":"/assets/scenes/hogmanay.webp","sha256":"c86b7a652db091af55ad1493d906f68b8ee11acb0d635ec158d621263d5ca084","bytes":15430},{"path":"/assets/scenes/may-day.webp","sha256":"d6f996002a7398c9995032f50495ae74382d48b700911a72175d43f8071dc6df","bytes":27490},{"path":"/assets/scenes/midsummer.webp","sha256":"b5962e8c7f170fdb0e08129f8cc913cc38ece9cbd2b535201d967603dd76c379","bytes":41454},{"path":"/assets/scenes/pancake-day-spring.webp","sha256":"ee39badde6d56fd65c9b366b46a1e2d365b5345592455e33677cf84f997dabe6","bytes":23890},{"path":"/assets/scenes/pancake-day.webp","sha256":"5998d1f6343abd311d3f5ab7eb3e147726543f110085b14dd9336a61b01c5e28","bytes":30212},{"path":"/assets/scenes/spring.webp","sha256":"2deb4506d2dd48d339b2f394293c966bb3ac20383a70eb7a080c75689d2cc0c2","bytes":20254},{"path":"/assets/scenes/st-georges-day.webp","sha256":"09b1f04b2eb91ff689c43dd53ac0708221494c9fd81bbc83ea7e30d0f752290f","bytes":15186},{"path":"/assets/scenes/summer.webp","sha256":"be6eb93c196a34852f7f18985d2c48bf4150a6e0c509cad02a92486b05877429","bytes":32326},{"path":"/assets/scenes/winter.webp","sha256":"0a7ea91f671dd54661b797d858eba32f57dbf979bbc638969784d34cb37ce716","bytes":24718},{"path":"/assets/scenes/yorkshire-day.webp","sha256":"03b411265594b61b9f38a1934a7d15fdec283dded541b2985dfe0df59afcd25f","bytes":40186},{"path":"/assets/sounds/match-1.m4a","sha256":"e97f19bc15c0b8dc8291d2b3bd300ef127c57c78d439a1798252b3ae8f1622f8","bytes":8621},{"path":"/assets/sounds/match-2.m4a","sha256":"976b1d296e078abb5fa4340b2728f3ef7132096ffaad39d2dfa8b6d6261066ac","bytes":8819},{"path":"/assets/sounds/match-3.m4a","sha256":"f2094faab5422daf7338ca1743dc78f804f8f9b59c832c80cf30729546e10556","bytes":9861},{"path":"/assets/sounds/match-4.m4a","sha256":"ea00beab2d8ba625de8d6ac7b654c52056b8b3cc91b6516178649eeb741c7340","bytes":9458},{"path":"/assets/sounds/select.m4a","sha256":"d46b2b4edc45338397395615f76aad265392a62b7183f83812bef4c95728c44a","bytes":3517},{"path":"/assets/sounds/shuffle.m4a","sha256":"6a59218f360a82fd7914e77304983dae2801eeccd744b6e5ff65b0b7f0aa31f6","bytes":42942},{"path":"/assets/tiles/Back.svg","sha256":"0b5a510bd9fc56eca6cd9b4896d361bbf8bff5c6a4b4dc2d6d9b4b6fee713027","bytes":5945},{"path":"/assets/tiles/Chun.svg","sha256":"0779e513844e546575feefc560a1228f0acd67398b7e7b618d95414a6e0e7f30","bytes":5535},{"path":"/assets/tiles/Flower1.svg","sha256":"1169903248701e33a4c5ebf313ad32f2126102ef3199cf0d611310074065f581","bytes":658},{"path":"/assets/tiles/Flower2.svg","sha256":"b49ae8807eb72e273cc817d1e1c29fe56961af80bb46e9ad2370e2163f63df91","bytes":658},{"path":"/assets/tiles/Flower3.svg","sha256":"529a66ae79d662239b1942cc0189c0d2f1426f0afce8cd76e0e75c978a4e0bbb","bytes":658},{"path":"/assets/tiles/Flower4.svg","sha256":"70a49da3cbe429315110fea4a2a14ae56838e5b394d5c1dd20052318e5608e60","bytes":658},{"path":"/assets/tiles/Front.svg","sha256":"27ab7400c9a153d5776ad141d45752cdb67cd9b07da2117758b6d67303322dae","bytes":7417},{"path":"/assets/tiles/Haku.svg","sha256":"6a9fb5bdde9aec688a7b30a2ec84897ac328eec511cd69d620dc325ee69ba97a","bytes":385},{"path":"/assets/tiles/Hatsu.svg","sha256":"c8b4e13d708099a689d3193fd8ef1fbc2e597b7c54881c0ab942575430b4a583","bytes":10838},{"path":"/assets/tiles/Man1.svg","sha256":"1d62d305b6446e0bd58855df7c063b6f6d34ec6ebaf9fb2676d7a6eb31417205","bytes":9121},{"path":"/assets/tiles/Man2.svg","sha256":"1fb96896a4c03e049cd2ebff02bfb04d9916f74d2ef4e01ce5049ed23df02a4e","bytes":9531},{"path":"/assets/tiles/Man3.svg","sha256":"0aec7f6ccaa72ba1087056838b5207472c7a610c44b5f193b27bd6ee196fab90","bytes":10018},{"path":"/assets/tiles/Man4.svg","sha256":"c390c575079d1c8c51f5acfef34b1f76d74d530c3618349511f9fa4fe066de6b","bytes":10428},{"path":"/assets/tiles/Man5.svg","sha256":"8d8682df5916fc1397b6af974f78688ee7d5c0cf4e610e6df69c0008776c263a","bytes":11664},{"path":"/assets/tiles/Man6.svg","sha256":"d33492c093ac0e874ffd66d7311d55c5adeaccb9dea7a8958a5e7863afb7314b","bytes":10594},{"path":"/assets/tiles/Man7.svg","sha256":"92b814681d86b2a89128a57ef39e336405cf4d270cbe2fea674496f8b99339d2","bytes":9586},{"path":"/assets/tiles/Man8.svg","sha256":"d063fea9542d8219934bfb28ab8ee8ebc98af7b57c28e3cddf7efa5eb8e2e178","bytes":9573},{"path":"/assets/tiles/Man9.svg","sha256":"ed912abb43a8c66695ba7eaae591c7bcfbd185975f470595f6465b5a0fa68681","bytes":10160},{"path":"/assets/tiles/Nan.svg","sha256":"4e5f597d21d29d19541cf8ff24fb9590cb6969f8e9d8164fcf0f16edcd134648","bytes":7914},{"path":"/assets/tiles/Pei.svg","sha256":"4160370c36899035a156102b1e54ef75eff6aababf1d80d51f00e8aed4fcec85","bytes":6078},{"path":"/assets/tiles/Pin1.svg","sha256":"d730958b685fabd0c49a5de94a4acf9b51d991af4eff1eec7737c224f13e9780","bytes":10929},{"path":"/assets/tiles/Pin2.svg","sha256":"275c950d6391a2e68aa225e2e0a41d41e4323b6ced88f8d0ff830bda1ebbc942","bytes":8358},{"path":"/assets/tiles/Pin3.svg","sha256":"91742cc15fc51fde5c2e70af5428c543681563458f81f2a7b0138a0da979ae00","bytes":9964},{"path":"/assets/tiles/Pin4.svg","sha256":"f710354544fa2a8cced5f6996eed0cffa207fef290d3e6f69fdf28a314eeccda","bytes":12122},{"path":"/assets/tiles/Pin5.svg","sha256":"71bc4a96cef1a461cc0a82d1441733e0ca27b3bce7916a13681b846d5a160174","bytes":14279},{"path":"/assets/tiles/Pin6.svg","sha256":"1bb57ef8043c7751fb5cfb2ae53579b212864af8460ec5ac5d4ea6e78387891b","bytes":15760},{"path":"/assets/tiles/Pin7.svg","sha256":"9ed0abedeb1d46c9adb29c9d84ff3672ada2a3732613e6a3182907281ca865df","bytes":19923},{"path":"/assets/tiles/Pin8.svg","sha256":"bff1bac97b7d7eee1139b516bf1d6dbf8b7fb54cf1ad2d5a1016a29e9e0d1eb7","bytes":19966},{"path":"/assets/tiles/Pin9.svg","sha256":"46530536ab47ac6cf04963f5325a3f4e264c98fbcc8fffb0a11013441c769263","bytes":22265},{"path":"/assets/tiles/Season1.svg","sha256":"a86df2a1b9fbff38b78ac51ddd15da40178b1b6735cf74bd742c4c8d1c85c38a","bytes":542},{"path":"/assets/tiles/Season2.svg","sha256":"e67b59d93d84889de78b57c7cb6ebe2e95f92697793e63b924e68a1c2e2e3001","bytes":542},{"path":"/assets/tiles/Season3.svg","sha256":"eb856f35067a40ef376177940cb23067038c8a702ece88b44fd11615ec6f632d","bytes":542},{"path":"/assets/tiles/Season4.svg","sha256":"af273c4021dfb888d1f0cd04c2e668bf767038d99aa72417dd92b5abbbb77afa","bytes":542},{"path":"/assets/tiles/Shaa.svg","sha256":"87a60bca657148dc0309bfe9cac4201e9187db793cd3c2c726e5e6cce0427e1f","bytes":6495},{"path":"/assets/tiles/Sou1.svg","sha256":"d330f234cfe5af6bb8d01405332536e6aa180d7bde98ecbfa2a014795c3bc816","bytes":43902},{"path":"/assets/tiles/Sou2.svg","sha256":"fdb4dad053b061bcb90dc403f6c1c413bd8743c8a0fe2e86f6de833c6d1ffd32","bytes":10646},{"path":"/assets/tiles/Sou3.svg","sha256":"109982e1706fcd8dc7c44d40907e651422c61031ee51501ac38d0b55d5e60a42","bytes":14403},{"path":"/assets/tiles/Sou4.svg","sha256":"cd7b4c3e6ef0f81ee354e0b2067935005dfaf283c385ecf42956ea91039aff70","bytes":18616},{"path":"/assets/tiles/Sou5.svg","sha256":"50fc5d8c5c25d685c93ee9d1bae39f8eab47a3d5a32461ff5195f796bb17a365","bytes":21448},{"path":"/assets/tiles/Sou6.svg","sha256":"7f8913e819030e4d4a8d26e8cd2dcd397ec36322f717cc3290ed2b63c97e8317","bytes":25082},{"path":"/assets/tiles/Sou7.svg","sha256":"2e9f88bb40e5395e92c24d1beb36d1556acd56cea4e471651615f0811772b081","bytes":23407},{"path":"/assets/tiles/Sou8.svg","sha256":"80051f370b9ecb6c49acc889451b42217c67d86ab2254110999dc80bdf506f70","bytes":25271},{"path":"/assets/tiles/Sou9.svg","sha256":"65952f96d3ba3132030cf1a1aca4e906cd3a6560ab3045724ede37ae8c143d83","bytes":29150},{"path":"/assets/tiles/Ton.svg","sha256":"15ad3cd9a6234d89098dda66be66e90cf238ad507fa2f01c6a6a2cd8238e3bb1","bytes":7033},{"path":"/build-info.json","sha256":"6731befdb203df3f92420678f1632b5697fbb83b39d975f4c4ded2d899cee984","bytes":87},{"path":"/data/library.json","sha256":"a1f140a5cbb9561e4cdd28a81a034f3db3dc120bae89b225a96fbdf445fefb88","bytes":393621},{"path":"/icons/apple-touch-icon.png","sha256":"af09d6a2474086b0ca124cc5851f025afa483520bde764ea445c026ac74e77d6","bytes":44490},{"path":"/icons/icon-192.png","sha256":"78271e3df087f6b108b20b97f90a13e9bb7a197f3b09e56053c3f4439e46d717","bytes":49705},{"path":"/icons/icon-512.png","sha256":"26dfcc1753f8e03c34403f75bf6145ae29d0f03818ee32d104c6f16fb4f33bfc","bytes":264660},{"path":"/icons/icon-maskable-512.png","sha256":"0bea5c999637233893fa7d5fe9a71647baf7a0b6073b33c7e9a6a268bf159bd6","bytes":271546},{"path":"/icons/icon.svg","sha256":"46f8c923c549c8159163fa63c0946b27078a7f558265e73daec1af38c9d94e26","bytes":17452},{"path":"/","sha256":"11d29a4c2740cbe8d62f1fa2953881a9ac83645b5d680ea0c860a5ec16c562ff","bytes":3661},{"path":"/manifest.webmanifest","sha256":"12ccb5fbbd3d9096309607dfcee21c976a09b137f55126c50cb82aba6516623b","bytes":629},{"path":"/src/app.js","sha256":"a377a1ac2317f9b9f760b23a5834f621527d27adc999d1cbd6186c5a36bfb1f8","bytes":39395},{"path":"/src/calendar.js","sha256":"6863b69ba8058a54e932f8b5f93e179150e95bcc02ffe393e9132cd669e7c45a","bytes":7631},{"path":"/src/effects.js","sha256":"af2a852f08e31776e53a3a0fdb40beb1146c096c23f5ac15c70ee0bd5f108e7d","bytes":7765},{"path":"/src/engine.js","sha256":"0f7a9469eb4fbeff6e24d2e1b11629e67c647e8ac7ca6fcb512be9be6626ceed","bytes":12395},{"path":"/src/interaction.js","sha256":"15279bfee893498a42c1980a039f23525a96b27fc641fe61cbba350ff42f51a2","bytes":2522},{"path":"/src/library.js","sha256":"d5215ced216bfaffaf89e504c84f619a54c810f489a1aeddc5b106e9e3885886","bytes":2080},{"path":"/src/offline.js","sha256":"00bbcf3b90bdc0d990af96ea40a3c00d9e204e7b05f2d79db5f8b30cf6c0e3bd","bytes":8192},{"path":"/src/storage.js","sha256":"eaa83173c58cfab7d630bbd3e9ebb8b9ef94f48983f0fe5f5374e11aa51a796d","bytes":14699},{"path":"/src/tile-sets.js","sha256":"c4907aaaa5f80b400be1410128b1c36c4ac635e44589d48339496c9dd7c3d6a2","bytes":2222},{"path":"/styles/game.css","sha256":"26d8d546e0352abb80d247a8775996f0c6c0a65132c3e493ab6a4dbdaa6c35e5","bytes":18974}];
const PREFIX = `${APP_ID}-core-`;
const CACHE = PREFIX + BUILD_ID;
const clientBuilds = new Map();
let poorUntil = 0;
const manifest = { format: 1, appId: APP_ID, buildId: BUILD_ID, version: VERSION, core: FILES, media: [] };
const unavailable = () => new Response('Reconnect once to finish saving the game for offline use.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
async function network(url, milliseconds = 3000, consume = response => response, options = {}) {
  if (self.navigator.onLine === false || Date.now() < poorUntil) throw Error('No usable signal');
  const controller = new AbortController();
  let timer;
  const deadline = new Promise((_, reject) => {
    timer = setTimeout(() => {
      poorUntil = Date.now() + 90000;
      reject(Error('Connection timed out before the complete response was verified'));
      controller.abort();
    }, milliseconds);
  });
  const complete = async () => {
    const response = await fetch(url, { cache: 'no-store', ...options, signal: controller.signal });
    // Buffering removes Fetch response metadata, so reject redirects before rewrapping.
    if (response.redirected || ['opaque', 'opaqueredirect'].includes(response.type)) throw Error('Redirected or unreadable response');
    const bytes = await response.arrayBuffer();
    const headers = new Headers(response.headers);
    // Fetch has already decoded HTTP compression; the synthetic response contains plain bytes.
    headers.delete('content-encoding'); headers.delete('transfer-encoding');
    headers.set('content-length', String(bytes.byteLength));
    const buffered = new Response([204, 205, 304].includes(response.status) ? null : bytes,
      { status: response.status, statusText: response.statusText, headers });
    // The same deadline covers headers, every body byte, and the verifier/SHA digest.
    return await consume(buffered);
  };
  try { return await Promise.race([complete(), deadline]); }
  finally { clearTimeout(timer); }
}
async function hash(response) {
  const digest = await crypto.subtle.digest('SHA-256', await response.clone().arrayBuffer());
  return [...new Uint8Array(digest)].map(n => n.toString(16).padStart(2, '0')).join('');
}
function mimeOkay(file, response) {
  if (!response.ok || response.redirected || response.type === 'opaqueredirect') return false;
  const type = (response.headers.get('content-type') || '').toLowerCase();
  if (file.path === '/') return type.includes('text/html');
  if (/\.m?js$/.test(file.path)) return /javascript|ecmascript/.test(type);
  if (/\.css$/.test(file.path)) return type.includes('text/css');
  if (/\.(json|webmanifest)$/.test(file.path)) return /json|manifest/.test(type);
  if (/\.svg$/.test(file.path)) return type.includes('svg');
  if (/\.(png|webp|jpg|jpeg)$/.test(file.path)) return type.startsWith('image/');
  if (/\.(m4a|ogg|mp3)$/.test(file.path)) return type.startsWith('audio/');
  return true;
}
// Safari loads media in byte ranges and will not play a whole-file reply to a Range request.
async function ranged(request, response) {
  const range = /^bytes=(\d*)-(\d*)$/.exec(request.headers?.get('range') || '');
  if (!range || (range[1] === '' && range[2] === '')) return response;
  const body = await response.arrayBuffer(), size = body.byteLength;
  const start = range[1] === '' ? Math.max(0, size - Number(range[2])) : Number(range[1]);
  const end = range[1] === '' || range[2] === '' ? size - 1 : Math.min(size - 1, Number(range[2]));
  if (start > end) return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${size}` } });
  return new Response(body.slice(start, end + 1), { status: 206, headers: { 'Content-Type': response.headers.get('content-type') || 'application/octet-stream',
    'Content-Range': `bytes ${start}-${end}/${size}`, 'Content-Length': String(end - start + 1), 'Accept-Ranges': 'bytes' } });
}
async function verified(file) {
  const check = async response => {
    if (!mimeOkay(file, response) || await hash(response) !== file.sha256) throw Error(`Incomplete or corrupt release: ${file.path}`);
    return response;
  };
  // Allow for large files on slow connections: 20 seconds plus the time the file takes at 30 KB/s.
  const limit = 20000 + Math.ceil((file.bytes || 0) / 30);
  // Take the copy the page or an interrupted install already fetched, without another request. The checksum decides
  // whether it is right; a stale one is fetched again below.
  const cache = ['/', '/build-info.json', '/manifest.webmanifest'].includes(file.path) ? 'no-store' : 'force-cache';
  try { return await network(file.path, limit, check, { cache, priority: 'low' }); }
  catch (error) { if (!error.message.startsWith('Incomplete or corrupt')) throw error; return network(file.path, limit, check); }
}
// An update downloads only what changed: files whose checksum matches an earlier release are copied from its cache.
async function earlierReleases() {
  const names = (await caches.keys()).filter(name => name.startsWith(PREFIX) && name !== CACHE).reverse();
  return Promise.all(names.map(async name => {
    const cache = await caches.open(name), saved = await cache.match('/offline-manifest.json').then(r => r?.json()).catch(() => null);
    return { cache, hashes: new Map((saved?.core || []).map(file => [file.path, file.sha256])) };
  }));
}
async function reuse(file, releases) {
  for (const { cache, hashes } of releases) {
    if (hashes.get(file.path) !== file.sha256) continue;
    const response = await cache.match(file.path).catch(() => null);
    if (response && mimeOkay(file, response) && await hash(response) === file.sha256) return response;
  }
  return null;
}
self.addEventListener('install', event => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  try {
    const releases = await earlierReleases();
    let cursor = 0;
    // Smallest first, so the music does not hold up the files the game needs to open.
    const queue = [...FILES].sort((a, b) => a.bytes - b.bytes);
    const run = async () => { while (cursor < queue.length) {
      const file = queue[cursor++];
      await cache.put(file.path, await reuse(file, releases) || await verified(file));
    } };
    const results = await Promise.allSettled([run(), run(), run()]);
    const failed = results.find(result => result.status === 'rejected');
    if (failed) throw failed.reason;
    for (const file of FILES) if (!await cache.match(file.path)) throw Error('Core install is incomplete');
    await cache.put('/offline-manifest.json', new Response(JSON.stringify(manifest), { headers: { 'Content-Type': 'application/json' } }));
  } catch (error) { await caches.delete(CACHE); throw error; }
  // Deliberately no skipWaiting: an installed update cannot interrupt play.
})()));

async function askClientBuild(client) {
  if (!client) return BUILD_ID;
  if (clientBuilds.has(client.id)) return clientBuilds.get(client.id);
  return new Promise(resolve => {
    const channel = new MessageChannel();
    const timer = setTimeout(() => finish(BUILD_ID), 350);
    function finish(id) { clearTimeout(timer); channel.port1.close(); channel.port2.close(); clientBuilds.set(client.id, id); resolve(id); }
    channel.port1.onmessage = event => finish(typeof event.data?.buildId === 'string' ? event.data.buildId : BUILD_ID);
    try { client.postMessage({ type: 'OFFLINE_GET_CLIENT_BUILD' }, [channel.port2]); } catch { finish(BUILD_ID); }
  });
}
self.addEventListener('activate', event => event.waitUntil((async () => {
  // Keep each already-open tab on its own immutable core until it reloads.
  const clients = await self.clients.matchAll({ type: 'window', includeUncontrolled: true });
  await Promise.all(clients.map(askClientBuild));
  await self.clients.claim();
  const protectedBuilds = new Set([BUILD_ID, ...clientBuilds.values()]);
  const old = (await caches.keys()).filter(name => name.startsWith(PREFIX) && name !== CACHE);
  if (old.length) protectedBuilds.add(old.at(-1).slice(PREFIX.length));
  for (const name of old) if (!protectedBuilds.has(name.slice(PREFIX.length))) await caches.delete(name);
})()));

async function status(deep = false) {
  const cache = await caches.open(CACHE);
  let have = 0;
  const missing = [];
  for (const file of FILES) {
    const response = await cache.match(file.path);
    if (response?.ok && (!deep || await hash(response) === file.sha256)) have++;
    else missing.push(file.path);
  }
  return { ready: have === FILES.length, coreHave: have, coreTotal: FILES.length,
    mediaHave: 0, mediaTotal: 0, buildId: BUILD_ID, version: VERSION, missing };
}
async function repair() {
  const cache = await caches.open(CACHE);
  let repaired = 0;
  for (const file of FILES) {
    const response = await cache.match(file.path);
    if (response?.ok && await hash(response) === file.sha256) continue;
    try { await cache.put(file.path, await verified(file)); repaired++; } catch { break; }
  }
  return { ...await status(true), repaired };
}
self.addEventListener('message', event => {
  const data = event.data || {}, port = event.ports?.[0];
  if (data.type === 'CLIENT_BUILD' && event.source?.id && typeof data.buildId === 'string') clientBuilds.set(event.source.id, data.buildId);
  if (data.type === 'ACTIVATE_UPDATE') { self.skipWaiting(); return; }
  if (data.type === 'OFFLINE_STATUS' || data.type === 'REPAIR_OFFLINE') {
    event.waitUntil((data.type === 'REPAIR_OFFLINE' ? repair() : status(Boolean(data.deep)))
      .then(value => port?.postMessage(value)).catch(error => port?.postMessage({ ready: false, error: error.message })));
  }
});
self.addEventListener('fetch', event => {
  const request = event.request, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname === '/sw.js' || (url.pathname === '/build-info.json' && url.searchParams.has('probe'))) {
    event.respondWith(network(request.url).catch(unavailable)); return;
  }
  event.respondWith((async () => {
    const path = request.mode === 'navigate' || url.pathname === '/index.html' ? '/' : url.pathname;
    let buildId = BUILD_ID;
    if (request.mode !== 'navigate' && event.clientId) buildId = await askClientBuild(await self.clients.get(event.clientId));
    let cache = await caches.open(PREFIX + buildId);
    let response = await cache.match(path);
    if (response?.ok) return ranged(request, response);
    // A missing old asset can only be repaired from the current release when its hash agrees.
    let oldManifest = buildId === BUILD_ID ? manifest : await cache.match('/offline-manifest.json').then(r => r?.json()).catch(() => null);
    const file = oldManifest?.core?.find(item => item.path === path);
    if (!file) return network(request.url).catch(unavailable);
    try { response = await verified(file); await cache.put(path, response.clone()); return ranged(request, response); }
    catch { return unavailable(); }
  })());
});
