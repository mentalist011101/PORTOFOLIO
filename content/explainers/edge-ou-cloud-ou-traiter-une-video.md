---
title: Edge ou Cloud, où traiter une vidéo ?
date: 2027-01-01
lang: fr
level: intermediate
summary: Faut-il analyser une vidéo près de la caméra ou dans un centre de données ? Réponse avec les chiffres de notre projet VidP-Edge.
tldr: Traiter près de la caméra économise le réseau et survit aux coupures, le Cloud apporte la puissance de calcul ; un bon système décide quoi faire où, et le mesure.
---

Imaginez deux caméras dans deux lieux différents, reliées à Internet par une connexion lente et instable. On veut que chaque vidéo soit visible sur une page web publique, en plusieurs qualités, avec des sous-titres. Où faut-il faire ce travail : près des caméras, sur de petites machines, ou dans un centre de données puissant ?

C'est la question de notre projet de cloud computing, VidP-Edge. Voici comment nous y avons répondu, et pourquoi la réponse n'est ni « tout en local » ni « tout dans le Cloud ».

## Les deux extrêmes

**Tout envoyer au Cloud.** Les caméras envoient la vidéo brute, un serveur puissant fait tout. C'est simple, et le serveur peut utiliser de gros modèles. Mais chaque seconde de vidéo traverse le réseau, et le jour où la connexion tombe, plus rien n'arrive. Dans notre projet, c'est le mode de référence, celui auquel on compare les autres.

**Tout faire sur place.** Une machine près de la caméra, qu'on appelle un nœud Edge, fait tout le traitement et n'envoie que le résultat. Le réseau est soulagé, la vidéo ne quitte pas le site tant qu'on ne l'a pas décidé, et une coupure n'arrête pas le travail. Mais ces machines sont petites. Nous avons fait l'hypothèse du pire cas : 2 processeurs virtuels et 4 Go de mémoire par machine.

## Quatre critères pour choisir

Pour décider où placer chaque tâche, on regarde quatre choses.

- **La bande passante.** Combien d'octets traversent le réseau. Sur une connexion limitée à 5 ou 10 Mbit/s, c'est la ressource rare.
- **La latence.** Le temps entre le moment où la scène est filmée et celui où elle apparaît, sous-titrée, sur la page.
- **La puissance de calcul.** Certaines tâches demandent plus que ce qu'une petite machine peut donner.
- **La confidentialité et la résilience.** Ce qui reste sur place est moins exposé, et continue de fonctionner quand le lien tombe.

Aucun emplacement ne gagne sur les quatre. Tout l'enjeu est de répartir.

## Ce que fait notre Edge

Dans VidP-Edge, chaque nœud Edge fait beaucoup de choses lui-même :

1. il découpe la vidéo en segments de 6 secondes et les encode en 360p et en 480p, au format HLS qu'un navigateur sait lire ;
2. il découpe le son en blocs d'environ 30 secondes, saute ceux où personne ne parle, et produit un premier sous-titre avec un petit modèle de transcription ;
3. il range tout dans une file d'attente sur disque avant d'envoyer, et ne supprime un élément qu'une fois que le Cloud a confirmé l'avoir reçu ;
4. il garde l'original sur un espace à part.

Cette file d'attente change tout pendant une coupure. Nous avons mesuré qu'une vidéo de webcam, en 360p et 480p, produit environ 2,3 Mbit/s. Une coupure de deux minutes accumule donc environ 35 Mo, qu'il faut ensuite rattraper : environ 104 secondes à 5 Mbit/s, 36 secondes à 10 Mbit/s. Si la connexion devient vraiment trop lente, l'Edge n'envoie plus que le 360p, puis seulement les métadonnées, et rattrape le reste depuis l'original quand le lien revient. Rien n'est jeté.

## La surprise : ce que l'Edge ne sait pas bien faire

Au départ, nous pensions que l'Edge ferait aussi les sous-titres définitifs. Les mesures ont dit non. Sur nos vidéos en français, le petit modèle qui tient la vitesse sur la machine Edge se trompait sur plus d'un mot sur cinq. Aucun modèle assez léger ne donnait une qualité acceptable.

Nous avons donc partagé le travail autrement. L'Edge produit un **brouillon** de sous-titres, affiché tout de suite. Il envoie aussi le son, compressé au format Opus à environ 24 kbit/s, soit à peu près 1 % du volume de la vidéo. Le Cloud retranscrit ce son avec un modèle bien plus gros et remplace le brouillon par la **version définitive**. Pendant une coupure, le brouillon reste le seul sous-titre disponible, et la page l'indique.

C'est, je trouve, la meilleure illustration du compromis : le son voyage presque gratuitement sur le réseau, alors que le calcul de transcription est lourd. On envoie donc ce qui est léger, et on calcule là où il y a de la puissance.

## Décider en marche

Reste un cas : l'Edge est débordé, mais le réseau va bien. Notre système peut alors confier un flux entier au Cloud pendant un moment. L'Edge arrête de transcrire ce flux et envoie seulement le son, que le Cloud traite.

Cette décision suit des règles simples et lisibles, plutôt qu'un modèle appris : l'autonomie de la file d'attente, le retard de traitement et la confiance du modèle de transcription. Une durée minimale entre deux décisions évite que le système hésite sans arrêt d'un côté à l'autre. Une règle qu'on peut lire, on peut aussi l'expliquer et la mesurer.

## Ce qui reste à prouver

Le Cloud n'a pas une puissance infinie non plus. Sur une machine du même gabarit, le gros modèle de transcription ne suit pas deux flux en temps réel : les sous-titres définitifs arrivent avec du retard, et ce retard est affiché plutôt que caché.

Nous entrons maintenant dans la phase de mesure : latence, octets envoyés et évités par rapport au mode « tout au Cloud », pertes pendant une coupure, temps de reprise. Les règles de décision ont été écrites avant les mesures, pour ne pas ajuster la conclusion aux chiffres.

Si je devais résumer ce que ce projet m'a appris en une phrase : la vraie question n'est pas « Edge ou Cloud ? », mais « quelle tâche, à quel endroit, et comment je le prouve ? ».
