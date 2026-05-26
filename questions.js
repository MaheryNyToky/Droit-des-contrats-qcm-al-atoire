/**
 * Base de données des questions du QCM (Droit)
 * Chaque question possède un ID unique, un type ('qcm' ou 'open'), 
 * un énoncé, des options (pour les QCM) et une correction (rationale/réponse officielle).
 */
const questionsData = [
  {
    id: 1,
    type: "qcm",
    question: "Parmi ces propositions concernant l'évolution historique du droit, lesquelles sont exactes ?",
    options: [
      "Le Code d'Hammurabi (vers 1750 av. J-C) adopte une approche casuistique où chaque infraction entraîne une sanction spécifique.",
      "Le Corpus Juris Civilis a été compilé sous la République romaine pour formaliser les usages jurisprudentiels.",
      "Le Corpus Juris Civilis, compilé sous l'empereur Justinien au VIe siècle, pose les bases du droit civil moderne.",
      "Les premières manifestations du droit écrit remontent au XIIe siècle avec le travail des glossateurs en Italie."
    ],
    correctAnswers: [0, 2], // Index basés sur l'ordre initial du document
    rationale: "Le Code d'Hammurabi est bien casuistique et le Corpus Juris Civilis date du VIe siècle sous Justinien. Le droit romain sous la République était en partie non codifié, et les glossateurs apparaissent au Moyen Âge, non dans l'Antiquité."
  },
  {
    id: 2,
    type: "qcm",
    question: "Au Moyen Âge, quelles sources du droit coexistent au sein du système juridique pluraliste en Europe ?",
    options: [
      "Le droit canonique, ayant pour objectif de régir les questions religieuses et certaines relations civiles.",
      "Les coutumes locales, variables d'une région à l'autre et majoritairement non écrites.",
      "Les législations royales, issues de l'autorité monarchique pour uniformiser le droit sur certains territoires.",
      "Les ordonnances napoléoniennes unifiant le territoire européen dès le XIIe siècle."
    ],
    correctAnswers: [0, 1, 2],
    rationale: "Le pluralisme médiéval repose sur la coexistence des droits canonique, coutumier et royal. La codification napoléonienne n'intervient qu'en 1804."
  },
  {
    id: 3,
    type: "qcm",
    question: "Quel rôle ont joué les glossateurs et les commentateurs à partir du XIIe siècle ?",
    options: [
      "Ils ont rédigé la Déclaration des droits de l'homme et du citoyen.",
      "Les glossateurs ont annoté et interprété les textes anciens du droit romain redécouvert.",
      "Les commentateurs ont adapté les principes du droit romain aux réalités contemporaines de leur époque.",
      "Ils ont aboli l'ensemble des coutumes locales de l'Ancien Régime."
    ],
    correctAnswers: [1, 2],
    rationale: "Les glossateurs annotent les textes et les commentateurs les adaptent, participant à la rationalisation du droit moderne. Ils n'ont pas aboli les coutumes ni rédigé la DDHC."
  },
  {
    id: 4,
    type: "qcm",
    question: "Sous l'Ancien Régime en France, comment s'articulait le système juridique ?",
    options: [
      "Par la coexistence de nombreuses coutumes locales (Paris, Normandie, Provence) et d'ordonnances royales.",
      "Par une application uniforme et exclusive du Code civil sur tout le territoire.",
      "Par l'intervention des parlements qui enregistraient les ordonnances et pouvaient faire des remontrances au monarque.",
      "Par la suppression totale de l'autorité juridique du monarque au XVIIe siècle."
    ],
    correctAnswers: [0, 2],
    rationale: "L'Ancien Régime combine coutumes locales et ordonnances royales, les parlements jouant un rôle de modérateur via l'enregistrement et les remontrances. Le Code civil apparaît en 1804."
  },
  {
    id: 5,
    type: "qcm",
    question: "Quels principes fondamentaux ont été consacrés par la codification napoléonienne et le Code civil de 1804 ?",
    options: [
      "L'égalité devant la loi.",
      "La liberté contractuelle.",
      "La protection de la propriété privée.",
      "Le droit à la sécurité sociale et le droit du travail obligatoire."
    ],
    correctAnswers: [0, 1, 2],
    rationale: "Le Code civil de 1804 consacre l'égalité, la liberté contractuelle et la propriété. Le droit du travail et de la sécurité sociale émerge plus tard, aux XIXe et XXe siècles."
  },
  {
    id: 6,
    type: "qcm",
    question: "Comment se définit la distinction entre le Droit objectif et les droits subjectifs ?",
    options: [
      "Le Droit objectif est l'ensemble des règles et normes juridiques applicables à une société donnée à un moment précis.",
      "Les droits subjectifs sont les prérogatives individuelles conférées aux personnes par le Droit objectif.",
      "Le Droit objectif adopte une vision microscopique centrée exclusivement sur les interactions individuelles.",
      "Le Droit objectif fixe les conditions de reconnaissance et de protection des droits subjectifs."
    ],
    correctAnswers: [0, 1, 3],
    rationale: "Le Droit objectif est le cadre général (macro) et les droits subjectifs sont les prérogatives individuelles (micro) qui en découlent."
  },
  {
    id: 7,
    type: "qcm",
    question: "Dans un contrat de vente, comment se manifestent concrètement les droits subjectifs des parties ?",
    options: [
      "L'acheteur a le droit subjectif d'exiger la réception du bien acheté.",
      "L'acheteur a le droit subjectif de modifier unilatéralement le prix après la vente.",
      "Le vendeur a le droit subjectif de percevoir le prix convenu.",
      "Le Droit objectif s'efface totalement pour laisser place à la volonté pure des parties sans aucune sanction possible."
    ],
    correctAnswers: [0, 2],
    rationale: "Le contrat génère des droits réciproques (recevoir le bien / percevoir le prix) encadrés et sanctionnés par le Droit objectif."
  },
  {
    id: 8,
    type: "qcm",
    question: "Quelles sont les quatre conditions de validité d'un contrat fixées par le Droit objectif ?",
    options: [
      "Le consentement des parties et leur capacité juridique.",
      "Un objet certain et une cause licite.",
      "Une forme écrite obligatoire enregistrée devant le Conseil d'État.",
      "La présence obligatoire d'un tiers certificateur ou d'un représentant légal pour les majeurs autonomes."
    ],
    correctAnswers: [0, 1],
    rationale: "Selon les textes classiques du Code civil présentés, le contrat requiert le consentement, la capacité, un objet certain et une cause licite."
  },
  {
    id: 9,
    type: "qcm",
    question: "Quelle est la distinction majeure entre le sens formel et le sens matériel de la loi en droit français ?",
    options: [
      "Au sens formel, la loi est l'acte exclusivement voté par le Parlement (pouvoir législatif).",
      "Au sens matériel, la loi exclut totalement les textes rédigés par le Parlement.",
      "Au sens matériel, la loi englobe tous les textes normatifs à portée générale, incluant ceux produits par l'exécutif et l'administration.",
      "Le sens formel est issu des ordonnances de Louis XIV au XVIIe siècle."
    ],
    correctAnswers: [0, 2],
    rationale: "Le sens formel vise l'organe (le Parlement), tandis que le sens matériel vise le contenu (normes générales issues du Parlement, du gouvernement ou de l'administration)."
  },
  {
    id: 10,
    type: "qcm",
    question: "Quelles affirmations sont exactes concernant la hiérarchie et le domaine des lois ordinaires ?",
    options: [
      "Les lois ordinaires sont situées en dessous de la Constitution et des traités internationaux.",
      "Elles réglementent les domaines définis par l'article 34 de la Constitution (nationalité, crimes/délits, droits civiques).",
      "Elles peuvent être promulguées par le Premier ministre sans l'accord du Président de la République.",
      "Elles disposent d'une autorité supérieure aux lois organiques."
    ],
    correctAnswers: [0, 1],
    rationale: "Les lois ordinaires appliquent l'article 34 de la Constitution, sont inférieures aux lois organiques, et sont promulguées par le Président de la République."
  },
  {
    id: 11,
    type: "qcm",
    question: "Qu'est-ce qu'une ordonnance dans le contexte législatif français moderne ?",
    options: [
      "Une décision prise par les tribunaux de grande instance pour trancher un litige civil.",
      "Une interférence de l'exécutif dans le domaine législatif pour mener des réformes (ex : droit des contrats en 2016).",
      "Un texte obligatoirement soumis à référendum populaire selon l'article 34.",
      "Un procédé utilisé pour pallier l'instabilité législative, dont la légitimité peut poser question."
    ],
    correctAnswers: [1, 3],
    rationale: "Les ordonnances représentent l'incursion de l'exécutif dans le domaine de la loi pour légiférer rapidement, comme la réforme des contrats de 2016."
  },
  {
    id: 12,
    type: "qcm",
    question: "Quelles sont les caractéristiques procédurales spécifiques des lois organiques ?",
    options: [
      "Elles précisent ou complètent les dispositions de la Constitution.",
      "Elles se situent hiérarchiquement en dessous des lois ordinaires.",
      "Leur adoption nécessite souvent une majorité absolue des membres du Parlement.",
      "Elles doivent obligatoirement être soumises au Conseil constitutionnel avant leur promulgation."
    ],
    correctAnswers: [0, 2, 3],
    rationale: "Les lois organiques complètent la Constitution, se situent au-dessus des lois ordinaires, requièrent souvent la majorité absolue et passent obligatoirement par le Conseil constitutionnel."
  },
  {
    id: 13,
    type: "qcm",
    question: "Quels textes font explicitement partie du 'Bloc de constitutionnalité' en France selon les documents fournis ?",
    options: [
      "La Constitution du 4 octobre 1958.",
      "La Déclaration des droits de l'homme et du citoyen de 1789.",
      "Le Préambule de la Constitution de 1946 et la Charte de l'environnement de 2004.",
      "Le Traité de Lisbonne et les règlements de l'Union Européenne."
    ],
    correctAnswers: [0, 1, 2],
    rationale: "Le bloc de constitutionnalité comprend la Constitution de 1958, la DDHC de 1789, le Préambule de 1946 et la Charte de l'environnement de 2004."
  },
  {
    id: 14,
    type: "qcm",
    question: "Quelle est la différence majeure entre un règlement européen et une directive européenne ?",
    options: [
      "Le règlement est de portée générale et s'applique directement dans tous les États membres sans transposition.",
      "La directive s'applique directement sans aucune intervention des parlements nationaux.",
      "La directive fixe des objectifs à atteindre mais laisse aux États le choix des moyens pour y parvenir.",
      "La directive doit être obligatoirement transposée dans l'ordre juridique interne dans un délai imparti."
    ],
    correctAnswers: [0, 2, 3],
    rationale: "Le règlement s'applique directement (ex: RGPD), alors que la directive nécessite une loi ou un acte de transposition nationale pour intégrer ses objectifs."
  },
  {
    id: 15,
    type: "qcm",
    question: "En cas de non-transposition d'une directive européenne dans le délai imparti, quelles sont les conséquences ?",
    options: [
      "La directive devient nulle et non avenue pour l'État concerné.",
      "Le juge national doit prendre en compte la directive malgré tout.",
      "L'État membre défaillant peut être sanctionné pour non-respect de ses obligations européennes.",
      "La directive est automatiquement transformée en loi organique française."
    ],
    correctAnswers: [1, 2],
    rationale: "Passé le délai de transposition, la directive acquyerre des effets que le juge doit appliquer, et l'État s'expose à des sanctions pour manquement."
  },
  {
    id: 16,
    type: "qcm",
    question: "Quelles sont les modalités de saisine de la Cour de Justice de l'Union Européenne (CJUE) ?",
    options: [
      "La saisine directe par des particuliers, entreprises ou États pour annuler un acte ou réparer un préjudice.",
      "La saisine indirecte via une question préjudicielle posée par une juridiction nationale.",
      "La saisine exclusive et automatique par le Conseil Constitutionnel français.",
      "La saisine par renvoi direct de la Cour Européenne des Droits de l'Homme (CEDH)."
    ],
    correctAnswers: [0, 1],
    rationale: "La CJUE peut être saisie directement par les sujets de droit (États, entreprises, particuliers) ou indirectement par le mécanisme de la question préjudicielle."
  },
  {
    id: 17,
    type: "qcm",
    question: "Concernant la Convention européenne de sauvegarde des droits de l'Homme (CEDH) et sa Cour, quelles affirmations sont vraies ?",
    options: [
      "La Convention garantit des droits civils et politiques fondamentaux (interdiction de la torture, respect de la vie privée).",
      "Les arrêts de la Cour Européenne des Droits de l'Homme sont obligatoires pour les États membres concernés.",
      "Les arrêts de la Cour Européenne des Droits de l'Homme sont directement exécutoires par la force publique nationale.",
      "Il revient à l'État de prendre les mesures nécessaires pour faire cesser la violation constatée par la Cour."
    ],
    correctAnswers: [0, 1, 3],
    rationale: "Les arrêts de la Cour de Strasbourg (CEDH) sont obligatoires mais non exécutoires directement : c'est à l'État d'adapté sa législation ou sa pratique pour s'y conformer."
  },
  {
    id: 18,
    type: "qcm",
    question: "Comment s'organise la jurisprudence en tant que source complémentaire en droit français ?",
    options: [
      "Elle dispose d'une fonction interprétative (clarifier la loi) et d'une fonction créatrice (combler les vides juridiques).",
      "En théorie, elle n'a pas de force obligatoire et chaque juge reste libre de statuer différemment.",
      "En pratique, les décisions des juridictions supérieures (Cour de cassation, Conseil d'État) s'imposent de facto.",
      "Elle se situe hiérarchiquement au-dessus des lois ordinaires et des décrets."
    ],
    correctAnswers: [0, 1, 2],
    rationale: "La jurisprudence est une source de fait (de facto) essentielle par ses rôles créateurs et interprétatifs, même si la règle du précédent obligatoire n'existe pas en droit français théorique."
  },
  {
    id: 19,
    type: "qcm",
    question: "Quels sont les deux éléments constitutifs indispensables à la formation d'une coutume ?",
    options: [
      "Un élément matériel : la répétition constante et prolongée d'un comportement ou d'une pratique.",
      "Un élément formel : la validation par écrit par une ordonnance royale ou ministérielle.",
      "Un élément psychologique : la conviction profonde des membres de la communauté que cette pratique est juridiquement obligatoire.",
      "Un élément doctrinal : l'analyse systématique par des professeurs de droit en université."
    ],
    correctAnswers: [0, 2],
    rationale: "La coutume requiert l'association d'un usage répété (élément matériel) et de la conviction de sa force obligatoire (élément psychologique / opinio juris)."
  },
  {
    id: 20,
    type: "qcm",
    question: "Quelles sont les trois catégories de coutumes reconnues en fonction de leur rapport avec la loi ?",
    options: [
      "Secundum legem (qui complète la loi et s'applique en accord avec elle).",
      "Praeter legem (qui intervient en l'absence de loi pour combler un vide juridique).",
      "Contra legem (qui va à l'encontre de la loi, bien que très rarement admise).",
      "Intra legem (qui est rédigée directement par le Conseil Constitutionnel)."
    ],
    correctAnswers: [0, 1, 2],
    rationale: "Les trois formes de coutumes classiques sont secundum legem, praeter legem et contra legem."
  },
  {
    id: 21,
    type: "qcm",
    question: "Comment s'exerce l'influence de la doctrine sur le système juridique ?",
    options: [
      "Indirectement sur les juges, en éclairant leurs décisions ou en résolvant des ambiguïtés.",
      "Indirectement sur le législateur, en servant de base à la rédaction de nouvelles réformes.",
      "Sur la formation des futurs juristes en offrant un cadre théorique.",
      "Directement en annulant les contrats de vente non conformes au RGPD."
    ],
    correctAnswers: [0, 1, 2],
    rationale: "La doctrine n'est pas contraignante (elle ne peut rien annuler) mais influence tous les acteurs du droit par ses travaux théoriques et critiques."
  },
  {
    id: 22,
    type: "qcm",
    question: "Quels principes régissent l'existence et la capacité juridique d'une personne physique ?",
    options: [
      "La personnalité juridique s'acquiert dès la naissance, à condition de naître vivant et viable.",
      "Les éléments naturels (fleuves, forêts) possèdent par défaut la personnalité juridique en droit français.",
      "La pleine capacité d'exercer ses droits contractuels est juridiquement différée jusqu'à la majorité.",
      "Les mineurs ont besoin, sauf exception, de l'intervention de leur représentant légal pour conclure des contrats."
    ],
    correctAnswers: [0, 2, 3],
    rationale: "La personnalité juridique commence à la naissance (vivant et viable) ; la capacité d'exercice des droits est limitée pour les mineurs. Le droit français considère la nature comme un objet et non un sujet de droit."
  },
  {
    id: 23,
    type: "qcm",
    question: "En droit des contrats, quels sont les effets du décès d'une personne physique sur ses engagements ?",
    options: [
      "La mort annule automatiquement et rétroactivement l'intégralité des contrats en cours.",
      "Les contrats à caractère patrimonial (prêts, ventes) continuent de produire leurs effets et sont transmis aux héritiers.",
      "Les contrats conclus intuitu personae (contrat de travail, prestation artistique) prennent fin automatiquement.",
      "Les héritiers sont obligés de repeindre la maison si le défunt avait signé un contrat de travail de peintre en bâtiment."
    ],
    correctAnswers: [1, 2],
    rationale: "Les obligations patrimoniales sont transmises aux héritiers, tandis que les obligations strictement liées aux compétences ou à la personne du défunt (intuitu personae) s'éteignent."
  },
  {
    id: 24,
    type: "qcm",
    question: "Quels types de contrats portant sur le corps humain sont nuls en droit français pour non-respect de l'ordre public ?",
    options: [
      "La vente d'organes à titre onéreux.",
      "Les contrats de gestation pour autrui (GPA) à titre onéreux.",
      "Les contrats de travail imposant le port d'équipements de protection de la santé.",
      "Les contrats de mannequinat respectant les limites de la santé et de la sécurité."
    ],
    correctAnswers: [0, 1],
    rationale: "Le principe d'inviolabilité et de non-patrimonialité du corps humain (article 16-1 du Code civil) interdit le commerce d'organes ou de gestation pour autrui."
  },
  {
    id: 25,
    type: "qcm",
    question: "Comment une personne morale acquiert-elle la personnalité juridique en France ?",
    options: [
      "Par la simple volonté verbale des associés lors d'une réunion.",
      "Par la rédaction obligatoire de statuts écrits.",
      "Par son immatriculation ou enregistrement dans un registre spécifique (ex : Registre du Commerce et des Sociétés).",
      "Par un décret présidentiel systématique après vérification du Conseil d'État."
    ],
    correctAnswers: [1, 2],
    rationale: "La création d'une personne morale est une fiction juridique qui nécessite des formalités strictes : rédaction des statuts et immatriculation administrative."
  },
  {
    id: 26,
    type: "qcm",
    question: "Quelles sont les limites de la capacité juridique d'une personne morale à contracter ?",
    options: [
      "Elle ne peut agir en dehors de son objet social défini dans ses statuts.",
      "Elle possède exactement les mêmes droits extrapatrimoniaux familiaux qu'une personne physique.",
      "Une association sportive ne peut légalement conclure un contrat commercial totalement étranger à ses statuts.",
      "Sa capacité contractuelle s'éteint automatiquement dès le décès de son dirigeant fondateur."
    ],
    correctAnswers: [0, 2],
    rationale: "Le principe de spécialité limite la capacité de la personne morale à son objet social. Elle survit aux modifications ou décès de ses dirigeants physiques."
  },
  {
    id: 27,
    type: "qcm",
    question: "Concernant la responsabilité et la représentation des personnes morales, quelles propositions sont exactes ?",
    options: [
      "Les personnes morales doivent obligatoirement être représentées par des personnes physiques pour contracter.",
      "Un acte conclu par un représentant qui outrepasse ses pouvoirs statutaires peut être annulé.",
      "En principe, la responsabilité des associés est limitée à leurs biens propres (séparation des patrimoines).",
      "Les dirigeants sont pénalement irresponsables en cas de fraude ou d'abus de droit."
    ],
    correctAnswers: [0, 1, 2],
    rationale: "L'entité abstraite agit via des représentants physiques. Le patrimoine de la société est distinct de celui des associés, sauf exceptions ou fraudes."
  },
  {
    id: 28,
    type: "qcm",
    question: "Que deviennent les contrats en cours en cas de fusion ou de scission d'une personne morale ?",
    options: [
      "Ils sont immédiatement et définitivement résolus sans indemnité.",
      "Les obligations contractuelles sont transférées à la nouvelle entité issue de la réorganisation.",
      "La continuité des engagements est juridiquement garantie par le mécanisme de transmission.",
      "Ils doivent être obligatoirement soumis au vote du peuple par voie référendaire."
    ],
    correctAnswers: [1, 2],
    rationale: "Contrairement à la dissolution-liquidation qui solde les passifs, la fusion ou scission emporte transmission universelle du patrimoine et continuité des contrats en cours."
  },
  {
    id: 29,
    type: "qcm",
    question: "Comment se subdivisent les droits patrimoniaux au sein de la classification des droits subjectifs ?",
    options: [
      "En droits réels (maîtrise directe et immédiate sur une chose).",
      "En droits personnels ou droits de créance (exiger d'un débiteur l'exécution d'une prestation).",
      "En droits familiaux extrapatrimoniaux insaisissables.",
      "En droits organiques fixés par l'article 34 de la Constitution."
    ],
    correctAnswers: [0, 1],
    rationale: "Les droits patrimoniaux (qui ont une valeur marchande) se scindent classiquement en droits réels (sur les choses) et droits personnels (liens d'obligation entre personnes)."
  },
  {
    id: 30,
    type: "qcm",
    question: "Quelles sont les caractéristiques fondamentales du droit réel de propriété ?",
    options: [
      "Il confère les trois prérogatives : l'usus (user), le fructus (jouir) et l'abusus (disposer).",
      "Il se caractérise par son opposabilité à tous (erga omnes).",
      "Il ne peut faire l'objet d'aucune restriction d'intérêt général ou d'urbanisme.",
      "Il est considéré comme le droit réel principal par excellence en raison de son caractère absolu et perpétuel."
    ],
    correctAnswers: [0, 1, 3],
    rationale: "Le droit de propriété est absolu, perpétuel et opposable à tous (erga omnes), composé de l'usus, du fructus et de l'abusus, bien qu'il connaisse des limites d'ordre public."
  },
  {
    id: 31,
    type: "qcm",
    question: "Quels types d'obligations peuvent faire l'objet d'un droit personnel (droit de créance) ?",
    options: [
      "Une obligation de faire (réaliser un service).",
      "Une obligation de ne pas faire (ex : une clause de non-concurrence).",
      "Une obligation de donner (livrer un bien).",
      "Une obligation de changer unilatéralement la Constitution de 1958."
    ],
    correctAnswers: [0, 1, 2],
    rationale: "La prestation due par le débiteur au créancier consiste traditionnellement en une obligation de faire, de ne pas faire, ou de donner."
  },
  {
    id: 32,
    type: "qcm",
    question: "Quelles caractéristiques fondamentales distinguent les droits extrapatrimoniaux des droits patrimoniaux ?",
    options: [
      "Les droits extrapatrimoniaux sont inaliénables (on ne peut pas les vendre).",
      "Ils sont imprescriptibles (ils ne s'éteignent pas par le non-usage prolongé).",
      "Ils sont insaisissables par les créanciers.",
      "Ils possèdent une valeur économique directe négociable en bourse."
    ],
    correctAnswers: [0, 1, 2],
    rationale: "Intimement liés à la personne humaine, les droits extrapatrimoniaux sont hors du commerce juridique : inaliénables, imprescriptibles et insaisissables."
  },
  {
    id: 33,
    type: "qcm",
    question: "Quels droits font partie des droits extrapatrimoniaux de la personnalité ?",
    options: [
      "Le droit à la vie et à l'intégrité corporelle.",
      "Le droit au respect de la vie privée (protégé par l'article 9 du Code civil).",
      "Le droit à l'image (contrôler l'utilisation de son apparence).",
      "Le droit de propriété immobilière."
    ],
    correctAnswers: [0, 1, 2],
    rationale: "L'intégrité physique, la vie privée et l'image sont des attributs inhérents à la personne, protégés au titre des droits de la personnalité."
  },
  {
    id: 34,
    type: "qcm",
    question: "Comment la prescription extinctive s'applique-t-elle aux droits subjectifs en droit français ?",
    options: [
      "Le non-exercice d'un droit pendant un certain délai entraîné son extinction définitive.",
      "Le délai de droit commun pour réclamer une créance est de 5 ans (article 2224 du Code civil).",
      "L'action en réparation d'un défaut de conformité (garantie légale) se prescrit par 2 ans.",
      "Elle permet d'acquérir la propriété d'un bien en l'absence de contrat écrit."
    ],
    correctAnswers: [0, 1, 2],
    rationale: "La prescription extinctive éteint le droit d'action en raison de l'inaction du titulaire pendant les délais légaux (5 ans en droit commun, 2 ans pour la conformité)."
  },
  {
    id: 35,
    type: "qcm",
    question: "Quelles sont les caractéristiques de la renonciation à un droit subjectif ?",
    options: [
      "C'est un acte volontaire par lequel le titulaire décide de ne pas exercer ou d'abandonner son droit.",
      "La renonciation expresse peut être formalisée par une clause claire dans le contrat.",
      "La renonciation tacite se déduit d'un comportement non ambigu du titulaire.",
      "Elle est parfaitement valable et opposable lorsqu'elle porte sur le droit à la vie ou à la dignité humaine."
    ],
    correctAnswers: [0, 1, 2],
    rationale: "On peut renoncer de manière expresse ou tacite à un droit patrimonial, mais la renonciation est inopposable lorsqu'elle touche aux droits extrapatrimoniaux indisponibles."
  },
  {
    id: 36,
    type: "qcm",
    question: "En vertu de l'article 1101 du Code civil, quels sont les effets juridiques d'un contrat ?",
    options: [
      "Créer des obligations juridiques entre les parties.",
      "Modifier des obligations existantes.",
      "Mettre fin à des obligations juridiques.",
      "Modifier unilatéralement les ordonnances de la Constitution de 1958."
    ],
    correctAnswers: [0, 1, 2],
    rationale: "L'acte juridique contractuel a pour vocation de créer, modifier, transmettre ou éteindre des liens d'obligations entre les contractants."
  },
  {
    id: 37,
    type: "qcm",
    question: "Quels sont les grands principes fondamentaux qui gouvernent le droit des contrats ?",
    options: [
      "Le principe de la liberté contractuelle (négocier et conclure librement).",
      "La force obligatoire (les conventions légalement formées tiennent lieu de loi aux parties - article 1103).",
      "Le principe de bonne foi (article 1104) et le respect de l'ordre public.",
      "Le principe d'irresponsabilité civile contractuelle systématique."
    ],
    correctAnswers: [0, 1, 2],
    rationale: "Liberté contractuelle, force obligatoire, bonne foi et conformité à l'ordre public forment la clé de voûte du droit des obligations contractuelles."
  },
  {
    id: 38,
    type: "qcm",
    question: "Comment se définissent les contrats selon leur forme de conclusion (consensuel, solennel, réel) ?",
    options: [
      "Les contrats consensuels se forment par le seul échange des consentements sans forme spécifique.",
      "Les contrats solennels requièrent des formalités obligatoires (ex: acte notarié pour le contrat de mariage).",
      "Les contrats réels se formalisent exclusivement par la remise matérielle de la chose (ex: contrat de prêt).",
      "Tous les contrats en droit français sont obligatoirement réels et solennels sous peine de nullité absolue."
    ],
    correctAnswers: [0, 1, 2],
    rationale: "Le droit français consacre le consensualisme en principe, mais maintient des catégories solennelles (formes requises) et réelles (remise de la chose)."
  },
  {
    id: 39,
    type: "qcm",
    question: "Au sens de l'article 1128 du Code civil, le consentement des parties pour être valable doit être :",
    options: [
      "Libre.",
      "Éclairé.",
      "Tacite et non formalisé en présence d'un technicien.",
      "Exempt de toute cause licite ou d'objet certain."
    ],
    correctAnswers: [0, 1],
    rationale: "L'article 1128 exige un consentement libre (exempt de violence) et éclairé (exempt d'erreur ou de dol)."
  },
  {
    id: 40,
    type: "qcm",
    question: "Quels sont les trois vices du consentement de nature à entraîner la nullité du contrat ?",
    options: [
      "L'erreur.",
      "Le dol.",
      "La violence.",
      "La lésion de plus de la moitié du prix de l'objet social."
    ],
    correctAnswers: [0, 1, 2],
    rationale: "L'erreur, le dol et la violence vicient le consentement et permettent à la partie victime d'agir en nullité relative du contrat."
  },
  {
    id: 41,
    type: "qcm",
    question: "Dans la situation factuelle du TP2 (Nova Solutions c/ Brico Expert), quels éléments caractérisent le dol de la part de Lucas ?",
    options: [
      "Lucas a affirmé mensongèrement que le logiciel gérait 500 employés alors qu'il savait qu'il plantait au-delà de 80.",
      "Lucas a délibérément omis cette information essentielle pour tromper Élodie.",
      "L'intention de tromper (élément intentionnel) est avérée par le témoignage de l'ancien employé.",
      "Le dol est écarté car le technicien a donné une information verbale après la signature du contrat."
    ],
    correctAnswers: [0, 1, 2],
    rationale: "Le dol est constitué par des manœuvres, mensonges ou réticence dolosive (dissimulation intentionnelle), pratiqués dans l'intention de tromper le cocontractant."
  },
  {
    id: 42,
    type: "qcm",
    question: "Quelle est la différence majeure entre le dol et l'erreur sur les qualités essentielles sur le plan juridique ?",
    options: [
      "Le dol implique obligatoirement une intention de tromper (mauvaise foi) de la part du cocontractant.",
      "L'erreur sur les qualités essentielles peut être commise de bonne foi par la partie qui s'est trompée, sans manœuvre externe.",
      "L'erreur de bonne foi ouvre systématiquement le droit à des dommages-intérêts punitifs contre l'acheteur.",
      "Le dol rend toujours l'erreur qu'il a provoquée excusable."
    ],
    correctAnswers: [0, 1, 3],
    rationale: "Le dol vicie le consentement par la tromperie provoquée (mauvaise foi), tandis que l'erreur est une fausse représentation spontanée de la réalité."
  },
  {
    id: 43,
    type: "qcm",
    question: "La remarque verbale du technicien lors de l'installation ('cela nécessiterait un paramétrage supplémentaire') purge-t-elle le vice de consentement initial ?",
    options: [
      "Oui, car un contrat en droit informatique est toujours exclusivement verbal.",
      "Non, car cette information est intervenue postérieurement à la conclusion et signature du contrat.",
      "Non, le consentement s'analyse au moment précis de la formation du contrat.",
      "Oui, car le technicien possède un mandat de modification de l'objet social de Brico Expert."
    ],
    correctAnswers: [1, 2],
    rationale: "Les vices du consentement s'apprécient au moment de la conclusion du contrat. Une information verbale tardive ne peut régulariser la tromperie commise lors de la phase précontractuelle."
  },
  {
    id: 44,
    type: "qcm",
    question: "Pour qualifier la demande de 9 000 € de Nova Solutions de 'violence économique' (article 1143 du Code civil), quelles conditions cumulatives doivent être réunies ?",
    options: [
      "L'existence d'un état de dépendance économique de la victime (Brico Expert).",
      "L'abus frauduleux et manifeste de cet état de dépendance par le cocontractant.",
      "L'obtention d'un avantage manifestement excessif que la victime n'aurait pas consenti sans cette contrainte.",
      "L'absence totale de faute ou d'erreur URSSAF de la part du gouvernement."
    ],
    correctAnswers: [0, 1, 2],
    rationale: "La violence économique au sens de l'article 1143 exige l'exploitation abusive d'un état de dépendance pour en extraire un avantage manifestement excessif."
  },
  {
    id: 45,
    type: "qcm",
    question: "Quelle est la structure exacte de la méthode syllogistique à appliquer lors de la résolution d'un cas pratique de droit lors des examens ?",
    options: [
      "Majeure (Enoncer la règle de droit, articles, notions théoriques).",
      "Mineure (Application en l'espèce : confronter les faits précis du texte à la règle).",
      "Conclusion (Réponse claire et directe à la question posée).",
      "Introduction doctrinale historique obligatoire remontant à 1750 avant J-C."
    ],
    correctAnswers: [0, 1, 2],
    rationale: "La méthode du cas pratique repose scrupuleusement sur le syllogisme juridique : Règle de droit (Majeure), Application en l'espèce (Mineure), Conclusion."
  },
  {
    id: 46,
    type: "qcm",
    question: "Quelle est la durée de l'épreuve de contrôle continu mentionnée dans les notes de cours du module ?",
    options: [
      "1h30.",
      "3h00.",
      "45 minutes.",
      "Pas de limite de temps (épreuve à distance sous Windows 11)."
    ],
    correctAnswers: [0],
    rationale: "Les notes manuscrites indiquent explicitement 'Contrôle Continu 1h30' comprenant un cas pratique et des questions de cours."
  },
  {
    id: 47,
    type: "qcm",
    question: "Quelles sont les caractéristiques du contrat unilatéral par opposition au contrat synallagmatique ?",
    options: [
      "Le contrat unilatéral ne fait naître d'obligations qu'à la charge d'une seule partie (ex: la donation).",
      "Le contrat synallagmatique crée des obligations réciproques et croisées entre les parties (ex: la vente).",
      "Le contrat unilatéral ne requiert jamais le consentement du bénéficiaire pour être valable.",
      "L'obligation synallagmatique interdit le recours aux dommages-intérêts."
    ],
    correctAnswers: [0, 1],
    rationale: "La distinction repose sur la réciprocité des engagements au moment de la formation du contrat : une seule partie s'oblige dans le contrat unilatéral, les deux dans le contrat synallagmatique."
  },
  {
    id: 48,
    type: "qcm",
    question: "Quels types d'actes administratifs se situent au plus bas niveau de la pyramide de la hiérarchie des normes juridiques françaises fournie ?",
    options: [
      "Les lois organiques votées à la majorité absolue.",
      "Les ordonnances signées par le Président de la République.",
      "Les règlements et directives du droit de l'UE.",
      "Les arrêtés administratifs (ministériels, préfectoraux, municipaux)."
    ],
    correctAnswers: [3],
    rationale: "D'après le schéma de la hiérarchie des normes, les arrêtés administratifs occupent la base de la pyramide sous les décrets, ordonnances et lois."
  },
  {
    id: 49,
    type: "qcm",
    question: "Quelle institution juridictionnelle suprême se trouve au sommet de l'ordre administratif en France ?",
    options: [
      "La Cour de cassation.",
      "Le Conseil d'État.",
      "Le Conseil Constitutionnel.",
      "La Cour d'appel d'Aix-en-Provence."
    ],
    correctAnswers: [1],
    rationale: "Le Conseil d'État est la juridiction suprême de l'ordre administratif français, comme l'indique la pyramide d'organisation judiciaire."
  },
  {
    id: 50,
    type: "qcm",
    question: "Qu'entend-on par 'Réticence dolosive' en droit des contrats ?",
    options: [
      "Le silence intentionnel d'une partie qui dissimule un fait qui, s'il avait été connu de l'autre partie, l'aurait empêchée de contracter.",
      "L'erreur matérielle de calcul commise par un logiciel informatique défaillant.",
      "Le refus légitime d'exécuter une prestation en l'absence de paiement de la facture.",
      "La violence physique exercée lors de la signature devant notaire."
    ],
    correctAnswers: [0],
    rationale: "Dissimuler volontairement une information déterminante pour le consentement du partenaire constitue une réticence dolosive, assimilée au dol."
  },
  {
    id: 51,
    type: "open",
    question: "Définis brièvement le Droit objectif.",
    correctAnswers: ["Ensemble des règles juridiques et normes obligatoires régissant la vie en société à un moment donné."],
    rationale: "Ensemble des règles juridiques et normes obligatoires régissant la vie en société à un moment donné."
  },
  {
    id: 52,
    type: "open",
    question: "Quelle est la sanction d'un contrat dont le consentement est vicié par le dol ?",
    correctAnswers: ["La nullité relative du contrat et l'attribution potentielle de dommages-intérêts."],
    rationale: "La nullité relative du contrat et l'attribution potentielle de dommages-intérêts."
  },
  {
    id: 53,
    type: "open",
    question: "Cite les trois traités fondateurs mentionnés constituant le droit primaire de l'UE.",
    correctAnswers: ["Traité de Rome (1957), Traité de Maastricht (1992), Traité de Lisbonne (2007)."],
    rationale: "Traité de Rome (1957), Traité de Maastricht (1992), Traité de Lisbonne (2007)."
  },
  {
    id: 54,
    type: "open",
    question: "Quelle formalité obligatoire distingue la personnalité juridique des personnes morales de celle des personnes physiques ?",
    correctAnswers: ["L'immatriculation administrative (enregistrement sur un registre), car sa personnalité est une fiction créée par la loi."],
    rationale: "L'immatriculation administrative (enregistrement sur un registre), car sa personnalité est une fiction créée par la loi."
  },
  {
    id: 55,
    type: "open",
    question: "Quelle est la prescription de droit commun des actions personnelles ou mobilières (article 2224 du Code civil) ?",
    correctAnswers: ["Un délai de 5 ans."],
    rationale: "Un délai de 5 ans."
  },
  {
    id: 56,
    type: "open",
    question: "Quelle différence fondamentale existe-t-il entre l'opposabilité d'un droit réel et celle d'un droit personnel ?",
    correctAnswers: ["Le droit réel est opposable à tous (erga omnes), le droit personnel ne l'est qu'au débiteur."],
    rationale: "Le droit réel est opposable à tous (erga omnes), le droit personnel ne l'est qu'au débiteur."
  }
];