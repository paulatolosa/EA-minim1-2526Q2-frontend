
**Prompt 1:**
haig d'implementar la funció de resenyas per ofertes aplicades al backend pero ara al frontend, de moment del frontend només he creat el resena.model.ts i el resena.service.ts. primer de tot mira si el meu enfoc es correcte, no em generis codi només explica.

**Resposta 1:**
Vas per molt bon camí! L'estructura que has muntat és coherent amb el projecte. He revisat els detalls del backend i he detectat uns quants punts que hauràs d'ajustar perquè la comunicació funcioni correctament:

1. Sobre el Model (resena.model.ts)
Noms dels camps: El backend espera que les claus es diguin exactament autorResena i associatedOferta (sense el sufix Id), encara que el que hi enviïs sigui l'string amb l'ID.
Tipat estricte: Per evitar errors, pots fer que label i value siguin més específics:
label: 'Communication' | 'Professionalism' | 'Collaboration'
value: 1 | 2 | 3 | 4 | 5
2. Sobre el Servei (resena.service.ts)
Port del Backend: He vist que a UsuarioService i a la configuració del backend el port és el 4000, mentre que al teu ResenaService has posat el 3000. Hauries de canviar-ho a 4000.
Creació de Ressenyes: Normalment, quan crees una ressenya, no envies el _id ni la data createdAt (ja que els genera la base de dades). Una bona pràctica seria fer que el mètode createResena accepti un tipus que exclogui aquests camps, per exemple: Omit<Resena, '_id' | 'createdAt'>.


**Prompt 2:**
vale entenc que el seguent pas ja es tota la part visual. crec que el més logic seria dins de ofertas, que per cada oferta en el llistat, tinguis un boto per veure les resenyes d'aquella oferta amb cada atribut, l'usuari que l'ha realitzat etc, prime rde tot aixo. es correcte aqiest plantejament i com plantejaries aixo. no fagis codi simplement guiam una mica

**Prompt 3**
es correcte la implementacio que he fet a oferta.ts amb la teva ajuda guiada? per veure les resenyes de cada oferta?

**Resposta 3**
Sí, la implementació a 

ofertas.ts
 és totalment correcta! Segueix perfectament el patró de "signals" que ja feia servir el component. Aquí tens un resum del que fa cada peça:

Signals (les variables d'estat):
reviewsModalOpen: Controla si el modal de ressenyes està obert o tancat.
activeReviews: Emmagatzema la llista de ressenyes de l'oferta seleccionada.
isLoadingReviews: Controla l'indicador de càrrega mentre es fa la petició.
reviewsOfertaId: Guarda l'ID de l'oferta seleccionada (per saber quines ressenyes s'estan mostrant).

**Prompt 4**
si us plau a partir de la funcio implementada a oferta.ts genera el codi per el el ofertes.css i per el ofertes.html

**Resposta 4** --> canvis fets:
.html--> a partir de la 196
.css--> a partir de la 128
