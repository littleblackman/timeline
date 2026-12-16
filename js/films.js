/**
 * Les films du jeu : leur identifiant Wikidata et l'adresse de leur affiche sur TMDB.
 * Le titre, la date et le réalisateur sont demandés à Wikidata pendant la partie.
 *
 * Pour ajouter un film : cherchez-le sur https://www.wikidata.org
 * et recopiez l'identifiant (Q...) affiché à côté de son titre.
 * L'affiche est facultative : mettez "" pour avoir une carte de couleur.
 */
const FILMS = {
    Q151599: "/vHDWZOpupmKB7iNuiWFqnUSjfmN.jpg", // Metropolis
    Q238211: "/fnPw9ouGT89hE8mcyxq9oUwQjP4.jpg", // Les Lumières de la ville
    Q45602: "/3BBRjJLZVhKbZTKci5kdKwGLynj.jpg", // Les Temps modernes
    Q134430: "/pf2dhaGRYNtBgjkw24ot3AAXfPi.jpg", // Blanche-Neige et les Sept Nains
    Q2875: "/z5cBuLqlIho5k6rIqjOVIKbwvg6.jpg", // Autant en emporte le vent
    Q193695: "/jBIVN3Ot73d4eGlL34T3jI5W0au.jpg", // Le Magicien d'Oz
    Q109116: "/rt9S0Xq7tWtTgZF8P4LDJbOUIkC.jpg", // Le Dictateur
    Q24815: "/BCEVJMEgKFqxMw5z8GBsw5vFQ5.jpg", // Citizen Kane
    Q132689: "/5tVekU5MvJjws4MDr3lXYL8tLjf.jpg", // Casablanca
    Q478209: "/6aj8YDvJcmnJA7nGwuJVfHCwNtz.jpg", // Assurance sur la mort
    Q204191: "/niniH26VfSTF7fefLWwipvNFGbL.jpg", // La vie est belle
    Q172837: "/8CM1etpLlkG9YipIPWGOm6a8JWk.jpg", // Le Voleur de bicyclette
    Q135465: "/zqc86MkNP2382tiXtBE1jn0XW7V.jpg", // Rashōmon
    Q309153: "/6rhCcgAMr0LsvPEdV7wO4yrWXMf.jpg", // Chantons sous la pluie
    Q26060: "/qDXtC5Pz5rACrMNbFKjWUCcI6JJ.jpg", // Voyage à Tokyo
    Q34414: "/xiPX9jCpPXQIqIrbbuHfsL4qt9c.jpg", // Fenêtre sur cour
    Q189540: "/4y5AUH8oN9iRP1oRymxIgXkvWqy.jpg", // Les Sept Samouraïs
    Q719471: "/mqAvgAbfWn27cItQAwxpfKAzDk1.jpg", // Haute Société
    Q2345: "/fFXrCl7nBFFaQU3IgTlinvk6vTi.jpg", // Douze Hommes en colère
    Q202548: "/hkhbbSQdsV3U0HtuPugHfx2wOi9.jpg", // Sueurs froides
    Q190086: "/euufDAwaAcCOxD4l0c5nsS8YBca.jpg", // Certains l'aiment chaud
    Q223139: "/fxwVitOtjxw2M2lz9SRmAgJNQMz.jpg", // La Mort aux trousses
    Q162331: "/gSlkB8TOiPpleqB0PyxmxGiDO9a.jpg", // Les Quatre Cents Coups
    Q163038: "/lzF8b44dAvXFagQnB1UZa2AF87q.jpg", // Psychose
    Q165512: "/i0it09qQB6kz7FDf7n0wRBmKyOQ.jpg", // Les 101 Dalmatiens
    Q177922: "/gjF7dByj6A9OBxMHmvgbimTavHp.jpg", // Du silence et des ombres
    Q228186: "/jEXGkKEIuyc6012BFpFJpaGOW5a.jpg", // Lawrence d'Arabie
    Q105702: "/3g1CRHeMVLFVM2dcXasu3kBw4qV.jpg", // Docteur Folamour
    Q209170: "/kAUDalZxhVGGr9A5JCYcATebBZO.jpg", // Mary Poppins
    Q60072: "/lZ9o594ZU4K3r4saCBXqxmkDChc.jpg", // La Mélodie du bonheur
    Q487789: "/835Yw9f0gYyR8RSsDKL34VEgCjL.jpg", // La Grande Vadrouille
    Q41483: "/qEr65B4yGlsmLQjcM0xjSUMfZS2.jpg", // Le Bon, la Brute et le Truand
    Q217627: "/8ZsiVoV6A79wCzAmj0osCBH6rx9.jpg", // Le Lauréat
    Q1454574: "/bgxgIpgFog5GgJXnsgGNVVHCznu.jpg", // Playtime
    Q103474: "/uwd79G32FPIL5B9UkRgSZvS0gbe.jpg", // 2001, l'Odyssée de l'espace
    Q168154: "/xjXKy5b2M3fDelAQItIswcDNvwm.jpg", // Il était une fois dans l'Ouest
    Q232000: "/okSvpbn4OBEHfjKeaN8ccZAvLAS.jpg", // Butch Cassidy et le Kid
    Q181086: "/n2oKNiEq9DZljqs6xsxs8hnsW9p.jpg", // Orange mécanique
    Q874496: "/CL2dCDlmM0zKbSPofbShj6OOHA.jpg", // L'Aventure du Poséidon
    Q47703: "/k3uIbYtiuK8pwbCcbma29nTqmgG.jpg", // Le Parrain
    Q274167: "/zApG4BHUfOsCbNcPfyHk6cKDboI.jpg", // L'Exorciste
    Q503343: "/o7KZkXEDzdc9wfwwFZTwprlQCDh.jpg", // Mondwest
    Q189505: "/wuRf6gkX0JUJsu1MeECPubhMRdd.jpg", // Les Dents de la mer
    Q25043: "/5y6rOuxx9TnhL0HSx6v6BdloCm6.jpg", // Monty Python : Sacré Graal !
    Q188652: "/5cfUTKtLYJx8WcTRJII4JRnlg6p.jpg", // Rocky
    Q47221: "/iyHQrfNsjZlfHJ8hyhNi0yAFnZa.jpg", // Taxi Driver
    Q17738: "/qelTNHrBSYjPvwdzsDBPVsqnNzc.jpg", // La Guerre des étoiles
    Q320588: "/jznNbJ80WvvlbLdGEjNsvwycDZC.jpg", // Rencontres du troisième type
    Q267721: "/eaRVdZWk1rSFT4eDaRnUFR7I7xZ.jpg", // Grease
    Q103569: "/l8CES84JndFlNfBNMxdLRYaLvI6.jpg", // Alien
    Q182692: "/scaiAT7I2KZ2GAeMvoU6Ro1515J.jpg", // Apocalypse Now
    Q24953: "/6RKbtDCMUaPboo1WYBUCNoVxgA9.jpg", // Monty Python : La Vie de Brian
    Q200437: "/dMnfize1bUFzHUwSoayGJmvrzYZ.jpg", // Stalker
    Q186341: "/cnniZQGtjK8kh2tsjih4GtkX6bl.jpg", // Shining
    Q181795: "/qDvctAykmNWAmi9G2GrVrwWx3pr.jpg", // Star Wars, épisode V : L'Empire contre-attaque
    Q174284: "/by5xmwAUVzXc3WyIyjMYCVaL5Lj.jpg", // Les Aventuriers de l'arche perdue
    Q184843: "/zHKWxyG4j404HVeSYHNH4niUpkW.jpg", // Blade Runner
    Q11621: "/5jl5sfhTeAlp60rM9GxoDA2dmX9.jpg", // E.T., l'extra-terrestre
    Q556933: "/jmYC29MkCkmXRT20qe3Fei5MIpN.jpg", // Christmas Story
    Q47075: "/9gp0H9EG8XVFtDk3s6IJZd97bEY.jpg", // Scarface
    Q179215: "/oiUd1KUXWZeDPGMr8TrtZcXzpQU.jpg", // Indiana Jones et le Temple maudit
    Q108745: "/6H6zVgrRBJouPryTllhY8z3gfB.jpg", // SOS Fantômes
    Q162255: "/oShNrYScpLBi4pyOjytPy9BerRr.jpg", // Terminator
    Q91540: "/iCgFtDUZxN8iUzNBCisjUrBmg2q.jpg", // Retour vers le futur
    Q104814: "/uafMg29wVV4XvxPS59s8nBBbP4i.jpg", // Aliens, le retour
    Q498906: "/uK8fRkPfQH3nLLOX5WVEA5E2HK.jpg", // La Folle Journée de Ferris Bueller
    Q110138: "/85kNHM0BWHE9All9GYeofwnbnu5.jpg", // Top Gun
    Q506418: "/cXzBtvaJE6cCKYcCvUUnArYsZ2y.jpg", // Princess Bride
    Q1905968: "/8fCn7TwTe0Z4fTugIiLssX6UcHe.jpg", // Akira
    Q464032: "/ywJsnH7BmM6GmugCvN6ZjIfgSHv.jpg", // Cinema Paradiso
    Q39571: "/eEpy8IiR8N0S6mgkdAjDCMlMYQO.jpg", // Mon voisin Totoro
    Q105598: "/1nOVVjbf8ucbeLmIlK5D2kCQQST.jpg", // Piège de cristal
    Q106316: "/oHBdsvdlPhzkJZOfax7Oy3X5mm7.jpg", // Le Cercle des poètes disparus
    Q471169: "/ghvbClWDXje0ksaL6ad2k7IZHCc.jpg", // Quand Harry rencontre Sally
    Q217182: "/tMCj9KY70NasF2KsiXWpg0m7smK.jpg", // Edward aux mains d'argent
    Q42047: "/v4c6WMVqUlSJHMyjHNj72iTFGhm.jpg", // Les Affranchis
    Q105031: "/7hvfmQ5zgwoxZZOHQ9uGMdIk43t.jpg", // Maman, j'ai raté l'avion !
    Q207954: "/apTFre4duDr92xJgsAts55OeHs1.jpg", // Pretty Woman
    Q179673: "/sIhRrRapijHVKOTfTp93YsP89e4.jpg", // La Belle et la Bête
    Q133654: "/sSQDxwm4r28YpJSQVyVOtpYVs0E.jpg", // Le Silence des agneaux
    Q170564: "/mRtFOHF93zW4kTp4JOYrH71vxBh.jpg", // Terminator 2 : Le Jugement dernier
    Q221202: "/gFhf8NwvEKCbNIOQZxLqj1i5DMy.jpg", // Maman, j'ai encore raté l'avion !
    Q72962: "/b62t5xsAMGZ2LOLbD0l85xQE3tr.jpg", // Reservoir Dogs
    Q167726: "/2E2dKGPTWoyiaSzgNaer9zpP49n.jpg", // Jurassic Park
    Q939176: "/cjki1jkGhrDhs9ir1dV7qsCqeXz.jpg", // L'Impasse
    Q483941: "/fLRbv1fGQD0OCPWkFy7PI2sESLj.jpg", // La Liste de Schindler
    Q488655: "/49ThJPqijvMmBCPuwVK2FDayi0N.jpg", // Un jour sans fin
    Q134773: "/zi6RNYK1vXjIvpSBgjatXRcFYh2.jpg", // Forrest Gump
    Q36479: "/n6UChiAOSTHGih2FBactLjA4Cdt.jpg", // Le Roi lion
    Q172241: "/t30GjttOdb5At1sYy8b3TOwFgWV.jpg", // Les Évadés
    Q484675: "/efqJtlo5J1hBNFmbwyjyAR9Mpr2.jpg", // Léon
    Q104123: "/4TBdF7nFw2aKNM0gPOlDNq3v3se.jpg", // Pulp Fiction
    Q162729: "/jMDUKicyulag7KeTWVrblElCMZq.jpg", // Braveheart
    Q190908: "/to6jUaLJonMuKW2YovtWfQKtLYP.jpg", // Seven
    Q171048: "/4cWLRhub0yY9VJpdw0nqoTPYyiN.jpg", // Toy Story
    Q222720: "/pvpLgOyk9SllaHv5N2Lokhdz2Me.jpg", // Fargo
    Q105387: "/bkCauryW2TOWaEkGqyJMuJ0pRUV.jpg", // Independence Day
    Q109135: "/wSjSdfnVjD6r8Fnn0K8FXz3JciM.jpg", // Trainspotting
    Q19355: "/c6NveyskoKlwAvouqEmKBRU0Pkp.jpg", // La vie est belle
    Q106506: "/8nx8sttha1Zidt73SbNncVfSwqk.jpg", // Le Cinquième Élément
    Q186572: "/1AfSDxBTYYtQRVY2V1ISgxXNPVx.jpg", // Princesse Mononoké
    Q44578: "/vpsvHLkoeKUjceIMeNSqCp3xEyY.jpg", // Titanic
    Q193835: "/dMxqv6b08mQCikVPZL4UBl2MuHR.jpg", // Will Hunting
    Q165817: "/mlSsQWIQV0NKIqqRQRI0yi9gqk8.jpg", // Il faut sauver le soldat Ryan
    Q214801: "/cOkoQaOPZBxqxQYlGu2i0o00sLn.jpg", // The Truman Show
    Q25139: "/s5PXkDqS8W3K4wCPNZBzf10zycw.jpg", // American Beauty
    Q190050: "/t1i10ptOivG4hV7erkX3tmKpiqm.jpg", // Fight Club
    Q208263: "/cRBUYC02CPsVa1GqBq6rfHn5a8g.jpg", // La Ligne verte
    Q83495: "/pEoqbqtLc4CcwDUDqxmEDSWpWTZ.jpg", // Matrix
    Q183063: "/7s3ekiDpic8NxDjwdLdOYDIX8Pe.jpg", // Sixième Sens
    Q128518: "/3fDI4D5rWefyUs7kLcvyafwBEmZ.jpg", // Gladiator
    Q190525: "/nK3cJaUWx1iaQ9Cs08JPtZqVzQ6.jpg", // Memento
    Q102438: "/fbxQ44VRdM2PVzHSNajUseUteem.jpg", // Harry Potter à l'école des sorciers
    Q484048: "/tdXtLG6L1QMwrv0MNdW6B9IwC8B.jpg", // Le Fabuleux Destin d'Amélie Poulain
    Q127367: "/5OPg6M0yHr21Ovs1fni2H1xpKuF.jpg", // Le Seigneur des anneaux : La Communauté de l'anneau
    Q155653: "/12TAqK0AUgdcYE9ZYZ9r7ASbH5Q.jpg", // Le Voyage de Chihiro
    Q164103: "/AjoFwrErCHZYCx4pYqH1F0CjrcA.jpg", // Un homme d'exception
    Q208108: "/nafyoqVGi87AwaV51GSJ0pk97gs.jpg", // Arrête-moi si tu peux
    Q737904: "/2lC9lzozlzVxCsSgPjRz5AWcz00.jpg", // Astérix et Obélix : Mission Cléopâtre
    Q244604: "/91dfWOkpjlqPkbZDjAjrReFqXQP.jpg", // Minority Report
    Q165325: "/mt4e0L5prfCzHhpxmxt5pvfHI0p.jpg", // Kill Bill: Volume 1
    Q132863: "/8zR2vXoXfdlknEYjfHvCbb1rJbI.jpg", // Le Monde de Nemo
    Q46717: "/jFmc6zbnx6mSoxejECYvdi3IHIs.jpg", // Pirates des Caraïbes : La Malédiction du Black Pearl
    Q208269: "/qCjJlDn3Pn6V4hwdsayM1plPcy1.jpg", // Eternal Sunshine of the Spotless Mind
    Q213326: "/1FLKNiL41KPRgByj4uwlIqrpD6f.jpg", // Les Indestructibles
    Q223374: "/t3TvNqHTLU1pMVdjG3lF7dSiG8s.jpg", // N'oublie jamais
    Q166262: "/taKcn26BMWnsUcMFSlr5RfGDtFB.jpg", // Batman Begins
    Q5890: "/qPiXmLpvgW576Hv8BI41yFIUwsQ.jpg", // V pour Vendetta
    Q216006: "/hV2WDaJ4l6VPipM08AkmhLFDWqE.jpg", // Le Labyrinthe de Pan
    Q172975: "/xHeuF5zzlx1YxkULiz0mx1TMBJ7.jpg", // Les Infiltrés
    Q269912: "/1rhgbRN1ecG7Y96yNrWA9D5Xu2v.jpg", // Into the Wild
    Q170035: "/iFcWBdTPeHQDS3OQxBcH3QaYXYv.jpg", // Ratatouille
    Q125076: "/r9zN2ZwT2nuUew4r9oApWRkiyIm.jpg", // Slumdog Millionaire
    Q163872: "/pyNXnq8QBWoK3b37RS6C3axwUOy.jpg", // The Dark Knight : Le Chevalier noir
    Q104905: "/4ImYwxnu4bOitzS9TDLnantF8mn.jpg", // WALL-E
    Q24871: "/7N8L80OaG8EBTDdRBjGqT8PBzCM.jpg", // Avatar
    Q25188: "/aej3LRUga5rhgkmRP6XMFw3ejbl.jpg", // Inception
    Q185888: "/cvUfwhoAReL4e5eegFCHM73rIda.jpg", // The Social Network
    Q595: "/usYMMeRiLZ2I5363w1XG25nXqvU.jpg", // Intouchables
    Q171861: "/khtVL4abxYczXAWbo1wAz13CLx3.jpg", // The Artist
    Q182218: "/ylsAO88v2tF0iXRFojPa0UaAJf1.jpg", // Avengers
    Q571032: "/vRXUnWrXUgXRoX0BaEcuNMfyeQt.jpg", // Django Unchained
    Q2579784: "/pCHaOeznx8xI0PEJsRtIAZqp4wM.jpg", // Gravity
    Q13417189: "/1pnigkWWy8W032o9TKDneBa3eVK.jpg", // Interstellar
    Q3521099: "/qcWTuWPu6x6t2MKt0MTfbResJiV.jpg", // The Grand Budapest Hotel
    Q15648198: "/3XriEpTdnplQRzyphAC0cu3emns.jpg", // Whiplash
    Q1757288: "/oLy2V6AWSEfdPgKOtrSGnwB3Q2R.jpg", // Mad Max: Fury Road
    Q6144664: "/KUhrtJN02RNt3Sxc4IMTa1d9Lt.jpg", // Vice-Versa
    Q20856802: "/5KIj6aioW1UtUT1IV0qqW5iZbNH.jpg", // La La Land
    Q25136235: "/8WzjAhgc4HvpN3Y6LLCc6AbpIhF.jpg", // Get Out
    Q42759035: "/tWjJ3ILjsbTwKgXxEv48QAbYZ19.jpg", // Joker
    Q61448040: "/7hLSzZX2jROmEXz2aEoh6JKUFy2.jpg", // Parasite
    Q55436290: "/iuFNMS8U5cb6xfzi51Dbkovj7vM.jpg", // Barbie
    Q108839994: "/boAUuJBeID7VNp4L7LNMQs8mfQS.jpg", // Oppenheimer
};
