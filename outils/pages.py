"""Écrit les pages de service, llms.txt et le sitemap. Lancer : python outils/pages.py"""
import json, html, pathlib
R = pathlib.Path(__file__).resolve().parent.parent / "public"
U = "https://cheickmedia.com"
JOUR = "2026-12-26"
V = "1226c"
ACCUEIL_FAQ = [
 ("Qui est Cheick N'Diaye ?", "Cheick N'Diaye est développeur web et SaaS à Dakar, au Sénégal. Il a conçu et mis en ligne Samalid, un logiciel de prospection pour les commerciaux d'Afrique de l'Ouest, et Kanaga, qui repère les arnaques sur TikTok."),
 ("Quels logiciels pouvez-vous construire ?", "Des applications web et des SaaS (logiciels par abonnement) : espace client, tableau de bord, paiement Wave et Orange Money, connexion à d'autres services par API, et agents IA avec plafond de dépense."),
 ("Avec quelles technologies travaillez-vous ?", "TypeScript, React, TanStack Start, Convex, Tailwind CSS et shadcn/ui, hébergés sur Cloudflare. Les tests passent par Vitest et Playwright."),
 ("Travaillez-vous à distance ?", "Oui. Je suis à Dakar, à l'heure GMT, soit une heure de décalage avec Paris en hiver. Je travaille en français."),
 ("Combien coûte une application ?", "Le prix dépend du nombre d'écrans, des paiements et des services à connecter. Décrivez-moi le besoin par e-mail : vous recevez un devis écrit avant tout engagement."),
]
PAGES = [
 dict(slug="developpeur-web-dakar", nom="Développeur web à Dakar", court="Applications web et SaaS",
  resume="Espace client, tableau de bord, abonnement : du besoin jusqu'à la mise en ligne.",
  titre="Développeur web à Dakar : applications et SaaS · Cheick N'Diaye",
  desc="Développeur web à Dakar, je crée des applications et des SaaS : espace client, tableau de bord, paiement mobile. Deux produits en ligne à essayer. Devis écrit.",
  h1=("Développeur web à Dakar", "pour vos applications et SaaS"),
  intro="Je suis Cheick N'Diaye, développeur web à Dakar. Je crée des applications web et des SaaS, c'est-à-dire des logiciels utilisés en ligne et payés par abonnement, de l'idée à la mise en production.",
  faire=[("Une application web sur mesure","Espace client, tableau de bord, gestion interne : des écrans pensés d'abord pour le téléphone."),
         ("Un SaaS complet","Comptes, abonnements, quotas, relances et back-office. J'ai construit ce parcours pour Samalid."),
         ("La connexion à vos outils","E-mail, WhatsApp, données, paiement : j'ai branché plus de 10 API sur un même produit.")],
  preuve=("Samalid, en production depuis novembre 2026","Un SaaS de prospection pour les commerciaux d'Afrique de l'Ouest : recherche d'entreprises, numéros vérifiés, carnet d'appels et paiement mobile. Plus de 350 tests automatisés, et un test de charge à 200 utilisateurs simultanés sans erreur.","https://samalid.com","Voir Samalid","samalid"),
  faq=[("Quelle différence entre un site web et une application web ?","Un site présente une activité. Une application permet de faire quelque chose : se connecter, enregistrer, payer, suivre. Si vos utilisateurs doivent retrouver leurs données, il vous faut une application."),
       ("Combien coûte une application web à Dakar ?","Tout dépend du nombre d'écrans, des paiements et des connexions à d'autres services. Je chiffre par écrit après avoir compris le besoin."),
       ("Est-ce que l'application marchera avec une connexion lente ?","C'est un point que je traite dès le départ : pages légères, hébergement réparti dans le monde par Cloudflare, et test sur petit écran avant la livraison.")]),
 dict(slug="integration-wave-orange-money", nom="Intégration Wave et Orange Money", court="Paiement Wave et Orange Money",
  resume="Le client paie avec son téléphone, le compte s'active tout seul.",
  titre="Intégrer Wave et Orange Money dans une application · Cheick N'Diaye",
  desc="Je branche Wave, Orange Money et la carte dans votre application ou SaaS : paiement confirmé, compte activé automatiquement, aucun double débit. Dakar, Sénégal.",
  h1=("Wave et Orange Money", "dans votre application"),
  intro="Je branche le paiement mobile dans les applications web : le client paie avec Wave, Orange Money ou sa carte, la confirmation arrive au serveur, et son accès s'active sans intervention.",
  faire=[("Le parcours de paiement","Choix de l'offre, paiement sur le téléphone, retour dans l'application et reçu par e-mail."),
         ("La confirmation côté serveur","Le prestataire prévient votre serveur par un message signé, appelé webhook. L'accès ne s'ouvre qu'après cette preuve."),
         ("Les cas qui coincent","Message reçu deux fois, paiement interrompu, remboursement : chaque paiement est compté une seule fois. C'est ce qu'on appelle l'idempotence.")],
  preuve=("Le paiement mobile de Samalid","Wave, Orange Money et carte passent par un agrégateur, actif depuis le 1er décembre 2026. Les quotas du client s'activent après vérification du paiement, et les renouvellements sont suivis.","https://github.com/ROCK2345T/product-portfolio/blob/main/docs/02-samalid-architecture-et-api.md","Lire l'architecture","samalid"),
  faq=[("Faut-il un compte marchand ?","Oui, chez Wave et Orange Money, ou chez un agrégateur qui regroupe plusieurs moyens de paiement. Le compte est à votre nom et l'argent arrive chez vous."),
       ("Agrégateur ou connexion directe ?","Un agrégateur se branche une fois pour plusieurs moyens de paiement, contre une commission. La connexion directe demande un contrat et un développement par opérateur. Le choix dépend de votre volume."),
       ("Peut-on faire un abonnement mensuel avec le paiement mobile ?","Oui, avec un rappel avant l'échéance et un nouveau paiement validé par le client. C'est le fonctionnement retenu pour Samalid.")]),
 dict(slug="agents-ia-senegal", nom="Agents IA pour les entreprises au Sénégal", court="Agents IA avec garde-fous",
  resume="Trier, lire, rédiger, surveiller : l'IA exécute, vous gardez la main.",
  titre="Agents IA pour entreprises au Sénégal · Cheick N'Diaye, développeur",
  desc="Je construis des agents IA pour les entreprises au Sénégal : tri, lecture de documents, veille, rédaction. Plafond de dépense, citations vérifiées, accord humain.",
  h1=("Des agents IA utiles", "pour les entreprises au Sénégal"),
  intro="Un agent IA est un programme qui enchaîne plusieurs étapes avec un modèle d'IA pour accomplir une tâche. J'en construis pour des usages précis, avec un coût plafonné et un humain qui décide.",
  faire=[("Lire et vérifier des documents","Sortir les pièces demandées d'un dossier, avec une citation contrôlée par le code pour chaque réponse."),
         ("Surveiller et alerter","Trier un flux de messages ou de vidéos, puis envoyer un rapport avec les preuves, y compris sur du contenu en wolof."),
         ("Préparer le travail d'une équipe","Rechercher, rédiger un brouillon, classer les réponses. L'envoi attend un accord ou un cadre validé.")],
  preuve=("Kanaga, qui repère les arnaques sur TikTok","Des règles simples écartent d'abord les vidéos sans intérêt, puis un modèle plus fin juge le reste. Au premier passage réel, 29 vidéos collectées, 4 jugées en détail, pour environ 0,21 $.","https://getkanaga.com","Voir Kanaga","kanaga"),
  faq=[("Combien coûte l'IA à l'usage ?","Chaque appel à un modèle est facturé selon la quantité de texte ou de vidéo traitée. Je mesure ce coût avant la mise en ligne et je pose un plafond avec un bouton d'arrêt."),
       ("Et si l'IA se trompe ?","Elle se trompera parfois. C'est pour cela que les réponses importantes citent leur source, que le code vérifie ce qui peut l'être, et qu'une personne valide les cas sensibles."),
       ("Faut-il toujours un agent IA ?","Non. Une règle simple ou un seul appel à un modèle suffit souvent, et coûte moins cher. Je le dis avant de commencer.")]),
]
e = lambda s: html.escape(s, quote=False)
j = lambda o: json.dumps(o, ensure_ascii=False, separators=(",", ":"))
faq_ld = lambda f, i: {"@type":"FAQPage","@id":i,"mainEntity":[{"@type":"Question","name":q,"acceptedAnswer":{"@type":"Answer","text":a}} for q,a in f]}
faq_html = lambda f: '<div class="faq">'+"".join(f"<details><summary>{e(q)}</summary><p>{e(a)}</p></details>" for q,a in f)+"</div>"
POLICES = '<link rel="preconnect" href="https://fonts.googleapis.com">\n<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>\n<link href="https://fonts.googleapis.com/css2?family=Geist:wght@400..700&family=Geist+Mono:wght@500;600&family=Space+Grotesk:wght@500..700&display=swap" rel="stylesheet">'
PIED = "<footer><div class=\"wrap\"><span>© 2026 Cheick Sidath N'Diaye · Développeur web et SaaS à Dakar</span><nav class=\"pied\" aria-label=\"Services\">" + "".join(f'<a href="/{p["slug"]}/">{e(p["court"])}</a>' for p in PAGES) + "</nav></div></footer>"

def page(p):
    url = f"{U}/{p['slug']}/"
    ld = {"@context":"https://schema.org","@graph":[
      {"@type":"Service","@id":url+"#service","name":p["nom"],"description":p["desc"],"url":url,"serviceType":p["court"],"provider":{"@id":U+"/#cheick"},"areaServed":[{"@type":"City","name":"Dakar"},{"@type":"Country","name":"Sénégal"}],"availableLanguage":"fr"},
      {"@type":"BreadcrumbList","itemListElement":[{"@type":"ListItem","position":1,"name":"Accueil","item":U+"/"},{"@type":"ListItem","position":2,"name":p["nom"],"item":url}]},
      {"@type":"Person","@id":U+"/#cheick","name":"Cheick Sidath N'Diaye","url":U+"/","jobTitle":"Développeur web et SaaS"},
      faq_ld(p["faq"], url+"#faq")]}
    pt, pp, pu, pl, pi = p["preuve"]
    autres = "".join(f'<a class="carte cas" href="/{o["slug"]}/"><h3>{e(o["court"])}</h3><p>{e(o["resume"])}</p></a>' for o in PAGES if o is not p)
    return f'''<!DOCTYPE html>
<html lang="fr">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{e(p["titre"])}</title>
<meta name="description" content="{html.escape(p["desc"])}">
<link rel="canonical" href="{url}">
<meta property="og:type" content="website"><meta property="og:locale" content="fr_FR"><meta property="og:url" content="{url}">
<meta property="og:title" content="{html.escape(p["titre"])}"><meta property="og:description" content="{html.escape(p["desc"])}">
<meta property="og:image" content="{U}/img/og-badge.jpg"><meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="/img/favicon.svg" type="image/svg+xml"><meta name="theme-color" content="#05060c">
{POLICES}
<link rel="stylesheet" href="/css/site.css?v={V}">
<script type="application/ld+json">{j(ld)}</script>
</head>
<body>
<nav class="nav" aria-label="Navigation principale"><a href="/">Accueil</a><a href="/#projets">Projets</a><a href="#faq">Questions</a><a href="#contact">Contact</a></nav>
<main class="service wrap">
<nav class="fil" aria-label="Fil d'Ariane"><a href="/">Accueil</a> / <span>{e(p["nom"])}</span></nav>
<h1><span class="degrade">{e(p["h1"][0])}</span> <span>{e(p["h1"][1])}</span></h1>
<p class="intro">{e(p["intro"])}</p>
<div class="actions"><a class="btn principal" href="mailto:cheick@cheickstudio.com">Décrire mon besoin</a><a class="btn" href="/#projets">Voir mes projets</a></div>
<h2 class="sous-titre">Ce que je fais</h2>
<div class="trois">{"".join(f'<div class="carte"><h3>{e(a)}</h3><p>{e(b)}</p></div>' for a,b in p["faire"])}</div>
<h2 class="sous-titre">Un exemple en ligne</h2>
<div class="carte exemple"><img src="/img/produits/{pi}.webp" alt="Écran d'accueil de {pi.capitalize()}" width="880" height="493" loading="lazy"><div><h3>{e(pt)}</h3><p>{e(pp)}</p><a class="btn" href="{pu}">{e(pl)}</a></div></div>
<h2 class="sous-titre">Comment ça se passe</h2>
<ol class="etapes"><li><b>Vous décrivez le problème.</b> Qui le vit, à quelle fréquence, ce que vous utilisez aujourd'hui.</li><li><b>J'écris le périmètre et le devis.</b> Ce qui est compris, ce qui ne l'est pas, et pourquoi.</li><li><b>Je construis par étapes.</b> Vous essayez chaque version dans votre navigateur.</li><li><b>Je mets en ligne.</b> Après les tests automatiques et une vérification sur téléphone et ordinateur.</li></ol>
<h2 class="sous-titre" id="faq">Questions fréquentes</h2>
{faq_html(p["faq"])}
<h2 class="sous-titre">Voir aussi</h2>
<div class="duo">{autres}</div>
<section id="contact"><div class="contact"><h2 class="titre-s">Parlons de votre projet</h2><p>Quelques lignes suffisent pour commencer. Je réponds en français.</p><div class="actions"><a class="btn principal" href="mailto:cheick@cheickstudio.com">M'écrire</a></div></div></section>
</main>
{PIED}
</body>
</html>
'''

PRODUITS = [("Samalid","https://samalid.com","SaaS de prospection pour les commerciaux B2B d'Afrique de l'Ouest : numéros vérifiés, contact du décideur, carnet d'appels, paiement Wave et Orange Money. En production depuis novembre 2026."),
 ("Kanaga","https://getkanaga.com","Repère les arnaques et les usurpations de marque sur TikTok, vidéos en wolof comprises. En ligne depuis décembre 2026."),
 ("Relais","https://github.com/ROCK2345T/product-portfolio/blob/main/docs/06-relais.md","Outil de prospection par e-mail piloté par un agent IA. Usage interne."),
 ("Karnet","https://karnet.cheickstudio.com","CRM mobile pour les commerçants de Dakar, développé en équipe de trois. Prototype public."),
 ("Dossier prêt","","Contrôle d'un dossier d'appel d'offres avant son dépôt. En test.")]

def principal():
    w = lambda f, t: ((R/f).parent.mkdir(exist_ok=True), (R/f).write_text(t, encoding="utf8", newline="\n"))
    for p in PAGES: w(f"{p['slug']}/index.html", page(p))
    urls = "".join(f"<url><loc>{U}/{s}</loc><lastmod>{JOUR}</lastmod>{im}</url>" for s, im in
        [("", "".join(f"<image:image><image:loc>{U}/img/{i}.webp</image:loc></image:image>" for i in ("portrait","produits/samalid","produits/kanaga","produits/karnet","produits/dossierpret")))]+[(p["slug"]+"/","") for p in PAGES])
    w("sitemap.xml", f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">{urls}</urlset>\n')
    w("robots.txt", "# Moteurs de recherche et moteurs IA bienvenus.\nUser-agent: *\nAllow: /\n\n"+"".join(f"User-agent: {b}\nAllow: /\n\n" for b in ("GPTBot","OAI-SearchBot","ChatGPT-User","ClaudeBot","Claude-SearchBot","PerplexityBot","Google-Extended","Applebot-Extended"))+f"Sitemap: {U}/sitemap.xml\n")
    w("llms.txt", "# Cheick N'Diaye, développeur web et SaaS à Dakar\n\n> Cheick Sidath N'Diaye est développeur web et SaaS à Dakar (Sénégal). Il conçoit et met en ligne des logiciels B2B : applications web, paiement Wave et Orange Money, agents IA.\n\n## En bref\n- Lieu : Dakar, Sénégal (GMT), travail à distance possible\n- Langue de travail : français\n- Disponibilité : freelance, janvier à juin 2027\n- Technologies : TypeScript, React, TanStack Start, Convex, Tailwind CSS, Cloudflare Workers, Vitest, Playwright\n- Contact : cheick@cheickstudio.com\n- GitHub : https://github.com/ROCK2345T\n- Activité vidéo du même auteur : https://cheickstudio.com\n\n## Produits\n"+"".join(f"- {'['+n+']('+u+')' if u else n} : {d}\n" for n,u,d in PRODUITS)+"\n## Services\n"+"".join(f"- [{p['nom']}]({U}/{p['slug']}/) : {p['intro']}\n" for p in PAGES)+"\n## Questions fréquentes\n"+"".join(f"### {q}\n{a}\n\n" for q,a in ACCUEIL_FAQ+[x for p in PAGES for x in p["faq"]]))
if __name__ == "__main__": principal()
