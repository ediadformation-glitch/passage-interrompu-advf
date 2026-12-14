"use strict";

const photos = {
  salon: { name: "Salon", alt: "Salon meublé d’un canapé, d’une table basse et d’un fauteuil", url: "https://www.pexels.com/photo/cozy-living-room-interior-with-comfy-couch-and-armchair-and-wooden-details-4846106/", credit: "Rachel Claire" },
  chevet: { name: "Chevet", alt: "Table de chevet près d’un lit", url: "https://www.pexels.com/photo/bedroom-interior-with-furniture-and-lamp-on-nightstand-4577654/", credit: "Rachel Claire" },
  gamelle: { name: "Gamelle", alt: "Chien mangeant dans une gamelle posée au sol", url: "https://www.pexels.com/photo/close-up-shot-of-a-dog-eating-6568949/", credit: "cottonbro studio" }
};

const chronology = [
  ["9 h 07 · Note de la première ADVF", "J’ai proposé de débarrasser le chevet pour retirer le sirop. Mme B. m’a répondu : “Je ne veux pas que vous touchiez à mes affaires. Je vous demande de partir.” J’ai rangé mon matériel et je suis partie. Le chevet est resté en l’état."],
  ["9 h 14 · Cahier de liaison, signé Mme B.", "Chevet désinfecté."],
  ["Pendant l’enquête · Paroles de Mme B.", "Quand elle est partie, j’ai mis du désinfectant moi-même. J’ai pulvérisé directement sur la trace de sirop. Je pensais que le produit ferait les deux."]
];
const rule = "On ne désinfecte que ce qui est propre.";
const finalSpeech = rule + " Sur votre table de chevet, je retire d’abord le sirop. Ensuite, si une désinfection est nécessaire, je vérifie que le produit convient et je respecte son temps de contact.";
const finalReply = "Vous m’avez demandé avant de déplacer quoi que ce soit, et je vois pourquoi vous procédez dans cet ordre. Vous pouvez continuer. Laissez-moi juste mon carnet près de moi.";
const transmission = [
  "Intervention interrompue à la demande de Mme B.",
  "Mme B. indique avoir appliqué un désinfectant sur le chevet encore souillé par du sirop.",
  "Nettoyage du chevet à reprendre avec son accord."
];

const puzzles = [
  ["Les traces du passage",2,"Ouvrez les trois points d’observation. Reliez chaque trace à un constat, puis qualifiez ce que vous voyez.","Une trace décrit l’état visible d’une surface. Une mention dans un cahier décrit ce que quelqu’un a déclaré.","Trois salissures observables. La mention « Chevet désinfecté » reste à vérifier."],
  ["Que représente le cercle de Sinner ?",3,"Comparez les deux fiches, choisissez une explication, puis associez les quatre facteurs TACT à leur rôle.","Repérez ce qui varie entre les deux fiches et ce qui reste identique.","TACT : température, action mécanique, chimie et temps. Les facteurs peuvent se compenser dans les limites du support et du produit."],
  ["Le placard presque vide",2,"Identifiez le facteur limité et composez une méthode pour le lino.","Le dosage et la température sont encadrés. Cherchez un levier dans le geste et un autre dans le temps.","Une chimie limitée invite à ajuster le geste ou le temps. Une graisse qui résiste demande un produit compatible."],
  ["La fenêtre fermée",3,"Répondez à Mme B. puis distinguez les deux voies de transfert possibles.","Commencez par la crainte exprimée par Mme B. Ensuite, séparez ce qui circule dans l’air de ce qui se transmet au contact.","Toux et pièce fermée : risque respiratoire possible. Mains, matériel et surfaces : risque de transfert par contact."],
  ["Le trajet d’une lavette",3,"Interrompez la chaîne à deux moments différents.","Après le chevet, repérez ce que la lavette a touché et ce que vos gants s’apprêtent à toucher.","Isoler la lavette utilisée, retirer les gants souillés au bon moment et laver à l’eau et au savon des mains visiblement sales."],
  ["Deux durées sur l’étiquette",3,"Comparez les fiches fictives et appuyez-vous sur leurs mentions pour répondre.","Cherchez ce qui doit se produire pendant l’application et ce qui est annoncé après.","Le temps de contact conditionne l’effet annoncé. La rémanence désigne un effet qui persiste dans les conditions indiquées."],
  ["Sortir sans repasser",2,"Construisez votre trajet. Retirez ou déplacez vos choix avant de valider.","Traitez les surfaces hautes avant le sol. Sur le sol, repérez d’où vous pouvez reculer jusqu’à la porte.","Du haut vers le bas, du propre vers le sale, du plus loin vers la sortie."],
  ["« Je vous demande de partir »",3,"Ouvrez les trois pièces, reclassez-les dans le temps et identifiez les gestes établis.","Une signature établit qui a écrit. Les paroles de Mme B. précisent qui a utilisé le produit et sur quel état de surface.","La première ADVF est partie à la demande de Mme B. Mme B. a pulvérisé sur le chevet encore souillé."],
  ["Les mots justes dans le cahier",3,"Composez une transmission qui distingue tâche prévue, faits rapportés et suite à donner.","Attribuez chaque information à la personne qui l’a donnée. Le mot « prévu » décrit une tâche à faire.","La désinfection du chevet ne peut pas être retenue. La reprise du nettoyage dépend de l’accord de Mme B."],
  ["Reprendre l’intervention avec Mme B.",4,"Obtenez un accord précis, réalisez les gestes convenus et expliquez votre méthode.","Visez un accord sur une zone, puis montrez un premier geste au chevet et une adaptation concrète pour le lino.","Mme B. accepte la reprise après avoir pu préciser ce qui reste à sa portée et entendu la raison des gestes."]
];

const key = "passage-interrompu-advf-v1";
const fresh = () => ({ page: 0, solved: false, sub: 0, phase: 0, fields: {}, opened: [], order: [], hint: false, reply: "", error: "", summary: "" });
let state = fresh();
let storage = true;
let home = true;
try {
  const saved = JSON.parse(localStorage.getItem(key));
  if (Number.isInteger(saved?.page) && saved.page >= 0 && saved.page <= 11) state = { ...fresh(), ...saved };
} catch { storage = false; }

const scene = document.querySelector("#scene");
const book = document.querySelector("#notebook");
const photo = (id, marks = [], feature = false) => {
  const p = photos[id];
  return `<figure class="evidence ${feature ? "feature" : ""}"><img src="./images/${id}.jpg" alt="${p.alt}"><figcaption>${p.name}</figcaption>${marks.map(([mark, label, x, y]) => `<button class="marker" style="--x:${x}%;--y:${y}%" data-open="${mark}" aria-label="Observer : ${label}" aria-pressed="${state.opened.includes(mark)}">${mark}</button>`).join("")}</figure>`;
};
const paper = html => `<section class="paper">${html}</section>`;
const tile = (title, body) => `<div class="tile"><h3>${title}</h3><p>${body}</p></div>`;
const quote = (speaker, words) => `<div class="quote"><strong>${speaker}</strong><p>« ${words} »</p></div>`;
const button = (label, action, primary = false) => `<button type="button" data-action="${action}"${primary ? ' class="primary"' : ""}>${label}</button>`;
const choice = (id, label, options) => `<fieldset><legend>${label}</legend><div class="choices">${options.map(([value, name]) => `<button type="button" class="choice" data-field="${id}" data-value="${value}" aria-pressed="${state.fields[id] === value}">${name}</button>`).join("")}</div></fieldset>`;
const select = (id, label, options) => `<div class="line-select"><label for="${id}">${label}</label><select id="${id}" data-select="${id}"><option value="">Choisir…</option>${options.map(([value, name]) => `<option value="${value}"${state.fields[id] === value ? " selected" : ""}>${name}</option>`).join("")}</select></div>`;
const match = (fields, options) => fields.map(([id, label]) => select(id, label, options)).join("");
const options = (...names) => names.map((name, index) => [String(index + 1), name]);
const good = pairs => Object.entries(pairs).every(([id, value]) => state.fields[id] === String(value));
const has = (...ids) => ids.every(id => state.opened.includes(id));

const observations = {
  "1": ["Près de l’entrée du salon", "Des marques terreuses ont séché sur le sol, sur le passage du chien."],
  "2": ["Près de la gamelle", "Un film luisant et gras entoure l’emplacement de la gamelle."],
  "3": ["Sur le chevet", "Une trace de sirop sèche reste collante. Dans le cahier, vous lisez « Chevet désinfecté »."]
};
function scenePhotos(interactive = false) {
  const places = [["salon","1","Sol du salon"],["gamelle","2","Gamelle du chien"],["chevet","3","Table de chevet"]];
  return `<div class="scene-photos">${places.map(([id,mark,label]) => {
    const img = `<img src="./images/${id}.jpg" alt="${photos[id].alt}" width="300" height="210"><span>${label}</span>`;
    if (!interactive) return `<div class="scene-preview">${img}</div>`;
    const opened = state.opened.includes(mark);
    return `<button class="scene-photo" data-open="${mark}" aria-pressed="${opened}">${img}<small>${opened ? "Observé ✓" : "Observer"}</small></button>`;
  }).join("")}</div>`;
}

function firstScreen() {
  if (state.phase === 0) {
    const count = ["1","2","3"].filter(id => state.opened.includes(id)).length;
    return scenePhotos(true) + paper(`<h2>${count} photo${count > 1 ? "s" : ""} sur 3 observée${count > 1 ? "s" : ""}</h2><div class="observation" aria-live="polite">${count ? ["1","2","3"].filter(id => state.opened.includes(id)).map(id => quote(...observations[id])).join("") : "<p>Cliquez sur une photo. Vos observations s’affichent ici.</p>"}</div>`);
  }
  if (state.phase === 1) return paper('<h2>Où est chaque salissure ?</h2>' +
    match([["boue","Boue"],["graisse","Graisse"],["sirop","Sirop"]],options("Dépôt collant sur le chevet","Dépôt de terre séchée sur le sol","Film gras près de la gamelle")));
  return paper('<h2>Que pouvez-vous affirmer ?</h2>' +
    match([["proprete","Propreté apparente"],["hygiene","Hygiène"],["desinfection","Désinfection"]],options("Ensemble des gestes de prévention","État visuel de la surface","Action sur des micro-organismes qui exige des éléments de vérification")));
}
const observationControls = items => `<div class="observe">${Object.entries(items).map(([id,[label]]) => `<button data-open="${id}" aria-pressed="${state.opened.includes(id)}">${label}</button>`).join("")}</div><div class="observation" aria-live="polite">${items[state.lastOpen] ? quote(...items[state.lastOpen]) : ""}</div>`;

const roles = options("Produit utilisé et action sur la salissure","Durée pendant laquelle l’action se fait","Degré de chaleur utilisé","Frottement, essuyage ou brossage");
const choicesTACT = [["temp","Température"],["meca","Action mécanique"],["chim","Chimie"],["temps","Temps"]];
const routeZones = {
  cadre: "Cadre du lit · hauteur 75 cm · peu sali",
  commode: "Étagère basse · hauteur 75 cm · peu salie",
  chevet: "Chevet · hauteur 75 cm · trace collante",
  fond: "Sol au fond · peu sali · loin de la porte",
  seuil: "Sol au seuil · plus sali · porte de sortie"
};
const orderControl = labels => `<div class="actions">${Object.entries(labels).map(([id,label]) => `<button data-add="${id}" ${state.order.includes(id) ? "disabled" : ""}>${label}</button>`).join("")}</div><h3>Votre ordre</h3>${state.order.length ? `<ol class="route">${state.order.map((id,i) => `<li><div><span>${labels[id]}</span><button aria-label="Monter : ${labels[id]}" data-move="${id}" data-step="-1" ${i === 0 ? "disabled" : ""}>↑</button><button aria-label="Descendre : ${labels[id]}" data-move="${id}" data-step="1" ${i === state.order.length - 1 ? "disabled" : ""}>↓</button><button aria-label="Retirer : ${labels[id]}" data-remove="${id}">×</button></div></li>`).join("")}</ol>` : "<p>Choisissez le premier élément.</p>"}`;
const methodOptions = options("Brosse souple compatible, frottement local et support peu humide.","Lavette microfibre compatible et temps d’action adapté, sans détremper.","Verser un peu plus de produit vaisselle pour renforcer le dosage.","Laisser une flaque sur la boue pour la ramollir.","Utiliser de l’eau très chaude sur tout le lino.");
const reasons = options("Ajuster l’action mécanique ou le temps dans les limites du revêtement et du produit.","Un produit plus concentré remplace toujours le détergent pour sol.","La chaleur ou un long trempage garantit le résultat sur ce lino.");

const screens = {
  1: firstScreen,
  2: () => paper(`<div class="pairs">${tile("Fiche A · essuyage courant","Même produit, même support, même température. Un passage avec une lavette, sur une trace récente.")}${tile("Fiche B · trace sèche","Même produit, même support, même température. Temps d’action adapté et frottement local.")}</div>` +
    choice("sinner","À quoi sert le cercle de Sinner ?",options("À fixer quatre réglages identiques pour chaque nettoyage.","À analyser quatre facteurs interdépendants pour ajuster l’efficacité du nettoyage.","À décider si une surface est désinfectée à partir de son aspect.")) +
    match(choicesTACT.map(([id,label]) => [id,label]),roles)),
  3: () => paper('<p>Le détergent pour sol est absent. Vous avez de l’eau, une microfibre et une brosse souple. Le liquide vaisselle est doux. Son emploi sur ce lino dépend des consignes du revêtement et de l’étiquette.</p>' +
    `<div class="pairs">${tile("T · Température","Choisir une température compatible avec le sol.")}${tile("A · Action mécanique","Déloger la trace par essuyage ou frottement compatible.")}${tile("C · Chimie","Vérifier le produit autorisé et sa dilution.")}${tile("T · Temps","Laisser agir seulement selon les consignes et le support.")}</div>` +
    choice("limited","Quel facteur est limité ?",choicesTACT) + choice("method","Composez votre méthode de départ.",methodOptions) + choice("reason","Quelle est votre justification ?",reasons)),
  4: () => photo("chevet",[],true) + paper(state.sub === 0 ?
    quote("Mme B.","Laissez fermé, j’ai froid.") + choice("air","Que lui proposez-vous ?",options("Ouvrir tout de suite et revenir quand la pièce sera aérée.","Lui proposer une couverture et une courte aération sans courant d’air direct, avec son accord.","Garder fermé et pulvériser près du lit pour traiter l’air.")) :
    quote("Mme B.",state.reply) + match([["toux","Toux en pièce fermée"],["poignee","Mains, lavette, poignée"],["trace","Sirop visible"]],options("Salissure observable","Risque possible de transfert par contact","Risque respiratoire possible"))),
  5: () => paper('<h2>Suivi des contacts</h2><div class="chain"><span>Chevet souillé</span>→<span>Lavette</span>→<span>Mains gantées</span>→<span>Poignée</span></div>' +
    (state.sub === 0 ? choice("lavette","Vous venez d’essuyer le chevet. Vous devez passer à une autre surface.",options("Plier la lavette et la réutiliser après un rinçage rapide.","Isoler la lavette utilisée et prendre une lavette propre pour la nouvelle zone.","Essuyer la poignée avec cette lavette avant de la ranger.")) :
    choice("gants","Les gants utilisés ont touché la lavette. Vous allez ouvrir la porte. Après retrait, vos mains sont visiblement sales.",options("Garder les gants pour ouvrir la porte, puis se laver les mains.","Retirer les gants utilisés sans se souiller davantage, puis laver les mains à l’eau et au savon avant la poignée.","Retirer les gants et appliquer du gel seul sur les mains visiblement sales.")))),
  6: () => paper('<p><strong>Supports pédagogiques fictifs.</strong> Ces mentions servent à lire une étiquette.</p>' +
    `<div class="pairs">${tile("Fiche A · Surface A","A1 · Pour surfaces compatibles préalablement nettoyées.<br>A2 · Maintenir la surface humide pendant le temps de contact indiqué sur la notice.<br>A3 · Parfum citron.")}${tile("Fiche B · Surface B","B1 · Respecter le temps de contact indiqué sur la notice.<br>B2 · Effet prolongé après application, uniquement dans les conditions d’essai indiquées.<br>B3 · Sans parfum ajouté.")}</div>` +
    match([["contact","Temps de contact sur A"],["persist","Effet qui se prolonge sur B"]],["A1","A2","A3","B1","B2","B3"].map(label => [label,label])) +
    choice("remanence","Comment reformulez-vous la rémanence ?",options("L’effet annoncé persiste après application dans les conditions indiquées.","La surface reste humide pendant l’application.","L’odeur du produit reste perceptible.")) +
    quote("Mme B.","Je le sens encore. Ça veut dire que ça désinfecte toujours ?") +
    choice("odeur","Que lui répondez-vous ?",options("Une odeur persistante prouve que le produit est encore actif.","L’odeur renseigne sur le parfum. L’effet annoncé et ses conditions se lisent sur la fiche.","Sans parfum, un produit n’a aucun effet désinfectant."))),
  7: () => paper('<p>Le cadre du lit et l’étagère sont à la même hauteur. Ils sont moins sales que le chevet et accessibles séparément. La porte est au seuil. Vous pouvez reculer du fond du sol jusqu’à cette porte.</p>' + orderControl(routeZones)),
  8: () => paper('<h2>Pièces du dossier</h2>' + observationControls({c:chronology[2], b:chronology[1], a:chronology[0]}) +
    (has("a","b","c") ? orderControl({c:"Paroles recueillies",b:"Mention signée",a:"Note de l’ADVF"}) +
    match([["quiPart","Personne partie"],["quiApplique","Personne qui a appliqué le produit"]],options("Mme B.","La première ADVF","La nouvelle ADVF")) +
    choice("support","Dans quel état était le chevet à l’application ?",options("Nettoyé puis rincé.","Encore souillé par le sirop.","Sec et sans trace observable.")) : "<p>Ouvrez chaque pièce pour reconstituer la suite des événements.</p>")),
  9: () => paper(`<div class="pairs">${tile("Liste des tâches prévues","Nettoyage du chevet")}${tile("Cahier de liaison","« Chevet désinfecté »")}</div>` +
    choice("trans1","Ouverture de la transmission",options("La première ADVF a quitté son poste sans raison connue.",transmission[0],"Nettoyage prévu, donc prestation réalisée.")) +
    choice("trans2","Fait à attribuer",options(transmission[1],"Le chevet a été désinfecté par la première ADVF.","Mme B. a mal fait le travail.")) +
    choice("trans3","Suite à donner",options("Confirmer la désinfection dans le cahier.","Pulvériser de nouveau sur le sirop.",transmission[2]))),
  10: () => paper((state.sub === 0 ?
    quote("Mme B.","Vous allez toucher à mes affaires, vous aussi ?") + choice("accord","Que lui dites-vous ?",options("Rassurez-vous, je suis professionnelle.","Qu’aimeriez-vous garder à portée de main ? Est-ce que vous m’autorisez à nettoyer seulement le coin où le sirop a coulé ?","Je déplace d’abord vos affaires, ça ira plus vite.")) :
    state.sub === 1 ?
    quote("Mme B.",state.reply) + choice("geste","Quel premier geste réalisez-vous sur la zone convenue ?",options("Retirer le sirop avec une lavette propre compatible, sur le coin autorisé, en laissant le carnet à sa portée.","Pulvériser le désinfectant directement sur la trace.","Déplacer le carnet sur la commode et nettoyer tout le chevet.")) :
    quote("Votre geste sur le chevet",finalSpeech) + quote("Mme B.","Je vois que vous laissez mon carnet près de moi. Et pour le lino, vous allez faire comment avec ce que j’ai ?") +
    choice("finalMethod","Démontrez le geste que vous choisiriez.",methodOptions) + choice("finalReason","Expliquez-lui pourquoi vous procédez ainsi.",reasons)))
};

function outcome(message, nextReply) {
  state.error = "";
  if (nextReply) {
    state.sub += 1;
    state.reply = nextReply;
    return;
  }
  state.solved = true;
  state.summary = message;
}

function methodIssue(id) {
  const mistakes = {
    "3": "Augmenter la dose peut abîmer le lino ou laisser un film. Respectez le dosage prévu et ajustez plutôt le geste ou le temps.",
    "4": "Une flaque peut endommager le revêtement ou ses jonctions. Travaillez localement, avec une humidité maîtrisée.",
    "5": "L’eau très chaude risque d’altérer le lino. Suivez les consignes du revêtement et privilégiez un outil compatible."
  };
  const value = state.fields[id];
  return value === "1" || value === "2" ? "" : mistakes[value] || "Sélectionnez un geste pour le lino.";
}

function validate() {
  const report = message => { state.error = message; };
  switch (state.page) {
    case 1:
      if (state.phase === 0) {
        if (!has("1","2","3")) return report("Cliquez sur les trois photos avant de continuer.");
        state.phase = 1;
        state.error = "";
        return;
      }
      if (state.phase === 1) {
        if (!good({boue:2,graisse:3,sirop:1})) return report("La terre sèche est au sol, le film gras près de la gamelle et le dépôt collant sur le chevet.");
        state.phase = 2;
        state.error = "";
        return;
      }
      if (!good({proprete:2,hygiene:1,desinfection:3})) return report("Séparez ce que l’œil permet de constater, les pratiques de prévention et l’action sur les micro-organismes.");
      return outcome("Une surface visuellement nette renseigne sur sa propreté apparente. Une désinfection exige de vérifier la préparation de la surface, la compatibilité du produit et son temps de contact.");
    case 2:
      if (!good({sinner:2})) return report("Entre A et B, la méthode change malgré un support, un produit et une température identiques. Le cercle aide à analyser ces ajustements.");
      if (!good({temp:3,meca:4,chim:1,temps:2})) return report("Relisez les quatre mots TACT et associez chacun au bon levier : chaleur, geste, produit, durée.");
      return outcome("Les facteurs sont interdépendants. On peut ajuster un ou plusieurs facteurs lorsque l’un est limité, dans les limites du support et des consignes du produit. Le cercle sert à raisonner la méthode.");
    case 3: {
      if (!good({limited:"chim"})) return report("Le détergent adapté manque : c’est l’action du produit, donc la chimie, qui est limitée.");
      const issue = methodIssue("method");
      if (issue) return report(issue);
      if (!good({reason:1})) return report("Associez votre geste à l’ajustement de l’action mécanique ou du temps dans les limites autorisées.");
      return outcome("Travaillez localement avec un outil compatible et peu d’humidité. Tout usage d’un produit suppose un accord des consignes du lino et de l’étiquette. Si la graisse résiste, signalez le besoin d’un détergent compatible.");
    }
    case 4:
      if (state.sub === 0) {
        if (good({air:2})) return outcome("", "D’accord pour un court moment si je garde ma couverture et que l’air ne vient pas directement sur moi.");
        if (good({air:1})) return report("Mme B. — « J’ai froid. Demandez-moi avant d’ouvrir. » Proposez un aménagement et obtenez son accord.");
        if (good({air:3})) return report("Mme B. — « Le produit risque de me gêner. » Un spray d’entretien ne remplace pas l’aération de la pièce.");
        return report("Choisissez une réponse à Mme B.");
      }
      if (!good({toux:3,poignee:2,trace:1})) return report("La toux en pièce fermée concerne l’air. Une chaîne de contacts concerne les mains, le matériel et les surfaces. Le sirop visible est une salissure.");
      return outcome("Une aération adaptée et acceptée renouvelle l’air. L’hygiène des mains et du matériel agit sur la voie de contact. La présence de sirop ne permet pas, à elle seule, de conclure à une contamination.");
    case 5:
      if (state.sub === 0) {
        if (!good({lavette:2})) return report("La lavette utilisée pourrait transférer ce qu’elle vient de recueillir. Isolez-la et prenez une lavette propre avant de changer de zone.");
        return outcome("", "Lavette isolée.");
      }
      if (!good({gants:2})) return report("Retirez les gants utilisés avant de saisir la poignée. Quand les mains sont visiblement sales, lavez-les à l’eau et au savon.");
      return outcome("Le transfert est interrompu deux fois : changement de lavette à la sortie de la zone souillée, puis retrait des gants utilisés et hygiène des mains avant de toucher la poignée.");
    case 6:
      if (!good({contact:"A2",persist:"B2"})) return report("Sur A, cherchez la consigne qui s’applique pendant le temps de contact. Sur B, cherchez la mention qui décrit un effet après application.");
      if (!good({remanence:1})) return report("La rémanence concerne la persistance de l’effet annoncé, dans les conditions indiquées par la fiche.");
      if (!good({odeur:2})) return report("Une odeur persistante renseigne sur le parfum. Pour juger de l’effet revendiqué, vérifiez l’étiquette et ses conditions.");
      return outcome("Le temps de contact est la durée requise pour obtenir l’effet annoncé. La rémanence est la persistance de cet effet après application dans les conditions indiquées. Fiez-vous à la fiche du produit.");
    case 7: {
      const [first, second, third, fourth, fifth] = state.order;
      if (state.order.length !== 5) return report("Placez les cinq zones avant de valider.");
      if (![first,second].includes("cadre") || ![first,second].includes("commode") || third !== "chevet") return report("Traitez les surfaces hautes avant le sol. À la même hauteur, commencez par le cadre du lit et l’étagère, moins sales que le chevet.");
      if (fourth !== "fond" || fifth !== "seuil") return report("Au sol, partez du fond et reculez vers le seuil pour éviter de repasser sur une zone lavée.");
      return outcome("Du haut vers le bas pour éviter les retombées sur le sol lavé, du propre vers le sale pour limiter les transferts, du plus loin vers la sortie pour préserver le trajet.");
    }
    case 8:
      if (!has("a","b","c")) return report("Ouvrez les trois pièces avant de conclure.");
      if (state.order.join("") !== "abc") return report("Comparez les deux heures écrites et placez les paroles recueillies pendant votre enquête en dernier.");
      if (!good({quiPart:2,quiApplique:1,support:2})) return report("La note indique qui est parti. La signature identifie qui a écrit. Le témoignage indique qui a pulvérisé et sur quoi.");
      return outcome("La première ADVF a quitté le domicile à la demande de Mme B. Le chevet est resté en l’état. Mme B. déclare avoir pulvérisé son produit directement sur la trace de sirop.");
    case 9:
      if (!good({trans1:2,trans2:1,trans3:3})) return report("Indiquez qui a demandé l’interruption, attribuez l’information à Mme B. et précisez que le nettoyage reste à reprendre avec son accord.");
      return outcome(rule + " Le nettoyage du chevet était prévu et n’a pas été réalisé. Mme B. a pulvérisé directement sur le sirop. La désinfection ne peut donc pas être retenue comme réalisée.");
    case 10: {
      if (state.sub === 0) {
        if (good({accord:2})) return outcome("", "Laissez-moi mon carnet près de moi. Vous pouvez nettoyer le coin du chevet où le sirop a coulé.");
        if (good({accord:1})) return report("Mme B. — « Vous dites que vous êtes professionnelle. Mais vous allez toucher à mes affaires ? » Faites-lui préciser ce qui doit rester à portée et demandez son accord pour une zone.");
        if (good({accord:3})) return report("Mme B. — « Attendez, je tiens à garder mes affaires près de moi. » Choisissez une réponse qui lui laisse la décision.");
        return report("Choisissez comment demander l’accord de Mme B.");
      }
      if (state.sub === 1) {
        if (good({geste:1})) return outcome("", "Sirop retiré sur le coin autorisé.");
        if (good({geste:2})) return report("Mme B. — « C’est ce que j’ai fait, et le sirop est resté. » Commencez par retirer la salissure.");
        if (good({geste:3})) return report("Mme B. — « Je vous ai donné mon accord pour le coin, et je veux garder le carnet près de moi. » Reprenez dans la zone convenue.");
        return report("Choisissez votre premier geste au chevet.");
      }
      const issue = methodIssue("finalMethod");
      if (issue) return report("Mme B. — « Vous êtes sûre que ça convient à mon lino ? » " + issue);
      if (!good({finalReason:1})) return report("Mme B. — « Expliquez-moi ce que ça change pour le nettoyage. » Reliez le geste choisi au levier que vous ajustez.");
      return outcome("Intervention reprise avec l’accord de Mme B. Vous avez observé une situation, choisi des gestes compatibles et expliqué leurs effets.");
    }
  }
}

function pickedMethod() {
  return methodOptions.find(([value]) => value === state.fields.finalMethod)?.[1] || "";
}

function showAnswer() {
  const answers = {
    1: [
      [{}, "La boue séchée est sur le sol du salon, la graisse est près de la gamelle et le sirop a collé au chevet."],
      [{boue:2,graisse:3,sirop:1}, "Boue → terre séchée sur le sol. Graisse → film gras près de la gamelle. Sirop → dépôt collant sur le chevet."],
      [{proprete:2,hygiene:1,desinfection:3}, "Propreté apparente → état visible. Hygiène → gestes de prévention. Désinfection → action sur les micro-organismes à vérifier."]
    ],
    2: [[{sinner:2,temp:3,meca:4,chim:1,temps:2}, "Le cercle de Sinner aide à ajuster quatre facteurs liés : température → chaleur, action mécanique → frottement, chimie → produit, temps → durée."]],
    3: [[{limited:"chim",method:1,reason:1}, "La chimie est limitée. Adaptez le frottement avec une brosse souple compatible, en gardant le lino peu humide."]],
    4: [
      [{air:2}, "Proposez une couverture et demandez l’accord de Mme B. pour une courte aération sans courant d’air direct."],
      [{toux:3,poignee:2,trace:1}, "Toux en pièce fermée → risque respiratoire. Mains, lavette, poignée → transfert par contact. Sirop visible → salissure."]
    ],
    5: [
      [{lavette:2}, "Isolez la lavette déjà utilisée et prenez une lavette propre pour la nouvelle zone."],
      [{gants:2}, "Retirez les gants utilisés puis lavez vos mains sales à l’eau et au savon avant de saisir la poignée."]
    ],
    6: [[{contact:"A2",persist:"B2",remanence:1,odeur:2}, "A2 indique le temps de contact. B2 indique la rémanence, c’est-à-dire la persistance de l’effet annoncé. L’odeur renseigne sur le parfum."]],
    7: [[{}, "Un ordre possible : cadre du lit, étagère basse, chevet, sol au fond, puis sol au seuil. Vous pouvez inverser le cadre et l’étagère."]],
    8: [[{quiPart:2,quiApplique:1,support:2}, "D’abord la note de l’ADVF, puis la mention signée, enfin les paroles recueillies. L’ADVF est partie à la demande de Mme B., qui a pulvérisé le produit sur le sirop."]],
    9: [[{trans1:2,trans2:1,trans3:3}, rule + " " + transmission.join(" ")]],
    10: [
      [{accord:2}, "Demandez à Mme B. ce qu’elle souhaite garder près d’elle et demandez son accord pour nettoyer uniquement le coin touché."],
      [{geste:1}, "Retirez le sirop avec une lavette propre compatible. Laissez le carnet à sa portée."],
      [{finalMethod:1,finalReason:1}, "Utilisez une brosse souple compatible avec un frottement local et peu d’humidité. Expliquez que vous adaptez le geste aux limites du lino et du produit."]
    ]
  };
  const [values,message] = answers[state.page][state.page === 1 ? state.phase : state.sub];
  if (state.page === 1 && state.phase === 0) state.opened = ["1","2","3"];
  if (state.page === 7) state.order = ["cadre","commode","chevet","fond","seuil"];
  if (state.page === 8) {
    state.opened = ["a","b","c"];
    state.order = ["a","b","c"];
  }
  for (const [id,value] of Object.entries(values)) state.fields[id] = String(value);
  state.error = "";
  state.answer = message;
  save();
  render("#answer");
  scene.querySelector("#answer").scrollIntoView({block:"nearest"});
}

function stageContent() {
  if (home) {
    const mainAction = state.page ? "Reprendre l’enquête" : "Commencer l’enquête";
    return `<div class="stage welcome"><h1>Passage interrompu</h1><p class="intro">Vous prenez le relais chez Mme B. Le cahier indique <strong>«&nbsp;Chevet désinfecté&nbsp;»</strong>. Que s’est-il vraiment passé ?</p>${scenePhotos()}<div class="actions">${button(mainAction,"start",true)}<span>10 énigmes · Environ 30 min</span></div></div>`;
  }
  if (state.page === 11) return `<div class="stage"><span class="kicker">DÉBRIEF INDIVIDUEL · 2 MIN</span><h1>Intervention reprise</h1><p class="intro">Relisez les faits avant de transmettre. Puis formulez, avec vos mots, ce qui a permis à Mme B. de donner son accord.</p>${paper("<h2>Chronologie résolue</h2>" + chronology.map(([title,words]) => quote(title,words)).join(""))}${paper("<h2>Transmission corrigée</h2><p>" + rule + "</p><p>" + transmission.join(" ") + "</p>")}${paper("<h2>Choix professionnels</h2><ul><li>Distinguer la salissure visible et les éléments qui permettraient d’établir une désinfection.</li><li>Ajuster l’action mécanique ou le temps selon les consignes du lino et du produit, puis traiter du haut vers le bas, du propre vers le sale et du plus loin vers la sortie.</li><li>Adapter l’aération avec l’accord de Mme B. et interrompre les transferts par contact avec du matériel propre et l’hygiène des mains.</li><li>Reconnaître le temps de contact et la rémanence à partir des mentions de l’étiquette.</li><li>Préciser avec Mme B. la zone d’intervention et la place de son carnet, puis lui expliquer les gestes.</li></ul>" + quote("Mme B.",finalReply) + "<p><strong>À formuler :</strong> Comment expliqueriez-vous à un collègue l’ordre des gestes au chevet et l’adaptation retenue pour le lino ?</p>")}</div>`;
  const [title,minutes,instruction,hint] = puzzles[state.page - 1];
  let content = screens[state.page]();
  if (state.solved && state.page === 9) content = paper("<h2>Transmission validée</h2><p>" + transmission.join(" ") + "</p>");
  if (state.solved && state.page === 10) content = paper(quote("Votre geste sur le chevet",finalSpeech) + "<p><strong>Votre geste sur le lino.</strong> " + pickedMethod() + " Vous ajustez le geste ou le temps dans les limites du revêtement et du produit.</p>" + quote("Mme B.",finalReply));
  const firstInstructions = ["Cliquez sur les trois photos pour relever les indices.","Choisissez l’emplacement de chacune des trois salissures.","Associez chaque terme à sa définition."];
  const prompt = state.page === 1 ? firstInstructions[state.phase] : instruction;
  const buttonLabel = state.page === 1 && state.phase === 0 ? "Continuer vers les questions" : state.answer ? "Continuer" : state.page === 10 ? ["Répondre à Mme B.","Effectuer ce geste","Démontrer et expliquer"][state.sub] : state.page === 4 && state.sub === 0 ? "Répondre à Mme B." : "Vérifier ma réponse";
  if (state.solved && state.page < 9) content = "";
  const revealButton = state.solved || state.answer ? "" : '<div class="actions">' + button("Voir la réponse","answer") + "</div>";
  return `<div class="stage"><span class="kicker">ÉNIGME ${state.page} SUR 10${state.page === 1 && !state.solved ? " · ÉTAPE " + (state.phase + 1) + " SUR 3" : ""}</span><h1>${title}</h1>${state.solved ? "" : '<p class="intro task">' + prompt + "</p>"}${revealButton}${content}<div id="feedback" class="feedback ${state.solved ? "ok" : ""}" role="status" tabindex="-1">${state.solved ? state.summary : state.error}</div>${state.answer && !state.solved ? '<div id="answer" class="feedback ok" role="status" tabindex="-1"><strong>Réponse</strong><br>' + state.answer + "</div>" : ""}<div class="actions">${state.solved ? button(state.page === 10 ? "Ouvrir le débrief" : "Énigme suivante","next",true) : button(buttonLabel,"validate",true) + (state.page === 1 && state.phase > 0 ? button("Revoir les photos","photos") : "") + button(state.hint ? "Masquer l’indice" : "Un indice ?","hint")}</div>${state.hint && !state.solved ? '<p class="hint" role="status">' + hint + "</p>" : ""}</div>`;
}

function save() {
  try { localStorage.setItem(key,JSON.stringify(state)); }
  catch { storage = false; }
}

function render(focus) {
  document.querySelector("#layout").classList.toggle("home",home);
  const progress = document.querySelector("#progress");
  progress.hidden = home;
  progress.innerHTML = home ? "" : `<span>${state.page === 11 ? "Débrief · 10 énigmes résolues" : "Énigme " + state.page + " sur 10"}</span><progress aria-label="Énigmes résolues" max="10" value="${state.page === 11 ? 10 : state.page - 1 + Number(state.solved)}"></progress>`;
  document.querySelector("#sidebar").hidden = home;
  document.querySelector("#book-shortcut").hidden = home;
  document.querySelector("#reset-open").hidden = state.page === 0;
  const collected = Math.max(0,Math.min(10,state.page - 1 + Number(state.solved)));
  document.querySelector("#count").textContent = collected + " / 10";
  document.querySelector("#notes").innerHTML = collected ? puzzles.slice(0,collected).map(([title,,,,note]) => `<article class="note-card"><strong>${title}</strong>${note}</article>`).join("") : "<p>Les conclusions rejoignent le carnet après chaque énigme résolue.</p>";
  scene.innerHTML = stageContent();
  if (!home && state.solved && state.page < 11) {
    scene.querySelectorAll(".paper button,.paper select,.marker").forEach(control => { control.disabled = true; });
  }
  if (focus === "scene") {
    scene.querySelector("h1").setAttribute("tabindex","-1");
    scene.querySelector("h1").focus();
    window.scrollTo(0,0);
  } else if (focus) {
    (scene.querySelector(focus + ":not(:disabled)") || scene.querySelector('[data-action="validate"]'))?.focus({preventScroll:true});
  }
}

function advance(page) {
  state = { ...fresh(), page };
  save();
  render("scene");
}

function openBook() {
  book.open = true;
  book.querySelector("summary").focus();
}

document.querySelector("#book-shortcut").addEventListener("click",openBook);

scene.addEventListener("change", event => {
  const id = event.target.dataset.select;
  if (id) {
    state.fields[id] = event.target.value;
    save();
  }
});

scene.addEventListener("click", event => {
  const control = event.target.closest("button");
  if (!control) return;
  const data = control.dataset;
  if (data.field) {
    state.fields[data.field] = data.value;
    save();
    scene.querySelectorAll(`[data-field="${data.field}"]`).forEach(option => {
      option.setAttribute("aria-pressed", String(option === control));
    });
    return;
  }
  if (data.open) {
    if (!state.opened.includes(data.open)) state.opened.push(data.open);
    state.lastOpen = data.open;
    save();
    render(`[data-open="${data.open}"]`);
    const observation = scene.querySelector(".observation");
    if (control.classList.contains("marker") && observation) observation.scrollIntoView({block:"nearest"});
    return;
  }
  if (data.add || data.remove || data.move) {
    if (data.add) state.order.push(data.add);
    if (data.remove) state.order = state.order.filter(id => id !== data.remove);
    if (data.move) {
      const index = state.order.indexOf(data.move);
      const next = index + Number(data.step);
      if (next >= 0 && next < state.order.length) {
        [state.order[index],state.order[next]] = [state.order[next],state.order[index]];
      }
    }
    save();
    render(data.add ? `[data-remove="${data.add}"]` : data.remove ? `[data-add="${data.remove}"]` : `[data-remove="${data.move}"]`);
    return;
  }
  switch (data.action) {
    case "start":
      home = false;
      if (state.page === 0) advance(1);
      else render("scene");
      return;
    case "hint":
      state.hint = !state.hint;
      save();
      render('[data-action="hint"]');
      if (state.hint) scene.querySelector(".hint").scrollIntoView({block:"nearest"});
      return;
    case "book":
      openBook();
      return;
    case "photos":
      state.phase = 0;
      state.error = "";
      state.answer = "";
      save();
      render("scene");
      return;
    case "answer":
      showAnswer();
      return;
    case "validate": {
      const previousSub = state.sub;
      const previousPhase = state.phase;
      const hadAnswer = Boolean(state.answer);
      state.answer = "";
      validate();
      save();
      if (state.error) {
        if (hadAnswer) render();
        const feedback = scene.querySelector("#feedback");
        feedback.textContent = state.error;
        feedback.focus();
      } else {
        render(state.sub !== previousSub || state.phase !== previousPhase ? "scene" : "#feedback");
        if (state.solved) scene.querySelector("#feedback").scrollIntoView({block:"nearest"});
      }
      return;
    }
    case "next":
      if (state.solved) advance(state.page + 1);
  }
});

const reset = document.querySelector("#reset-dialog");
document.querySelector("#reset-open").addEventListener("click", () => { reset.returnValue = ""; reset.showModal(); });
reset.addEventListener("close", () => {
  if (reset.returnValue === "reset") {
    home = true;
    advance(0);
  }
});
const credits = document.querySelector("#credits-dialog");
document.querySelector("#photo-credits").innerHTML = Object.values(photos).map(({name,url,credit}) => `<li><a href="${url}" target="_blank" rel="noopener">${name} · ${credit}</a></li>`).join("") + '<li><a href="https://www.pexels.com/license/" target="_blank" rel="noopener">Licence Pexels</a></li>';
document.querySelector("#credits-open").addEventListener("click", () => credits.showModal());

document.addEventListener("click", event => {
  const target = event.target.closest("button");
  if (!target || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const bounds = target.getBoundingClientRect();
  const ripple = document.createElement("span");
  ripple.className = "ripple";
  ripple.setAttribute("aria-hidden","true");
  ripple.style.left = (event.detail ? event.clientX - bounds.left : bounds.width / 2) + "px";
  ripple.style.top = (event.detail ? event.clientY - bounds.top : bounds.height / 2) + "px";
  target.append(ripple);
  ripple.addEventListener("animationend", () => ripple.remove(), {once:true});
}, true);

if (matchMedia("(max-width: 850px)").matches) book.open = false;
render();
