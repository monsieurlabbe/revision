/*
  Les grandes périodes de l'activité « Range dans la bonne période ».
  Une ligne par période :   niveau | nom | affichage | quand
    affichage : les bornes telles que l'élève les voit (facultatif, ex. –10 000 à –3 300)
    quand     : les bornes en chiffres (1914-1918, -10000 à -3301). Avant J.-C. : nombres négatifs.
  Une date est rangée dans la période qui la contient entièrement.
  Entre-deux-guerres : l'élève voit 1918-1939, mais le rangement se fait sur 1919-1938, sinon
  « septembre 1939 : Hitler envahit la Pologne » serait rangé dans l'entre-deux-guerres.
*/
window.PERIODES_TXT = `
6e | Le Paléolithique | –3 millions à –10 000 | -3000000 à -10001
6e | Le Néolithique | –10 000 à –3 300 | -10000 à -3301
6e | L'Antiquité | –3 300 à 476 | -3300 à 476
3e | La Première Guerre mondiale | | 1914-1918
3e | L'entre-deux-guerres | 1918-1939 | 1919-1938
3e | La Seconde Guerre mondiale | | 1939-1945
3e | La guerre froide | | 1947-1991
3e | Après la guerre froide | | 1992-2099
`;
