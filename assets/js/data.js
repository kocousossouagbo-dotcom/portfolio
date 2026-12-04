const DATA = {
  profile: {
    name: 'Hubert SOSSOU AGBO',
    title: 'Réseaux, cybersécurité & développement backend',
    school: 'L3 Informatique & Télécoms · INSTI Lokossa (UNSTIM)',
    tagline: 'Je construis des applications, des labs réseau et des outils de détection, et je documente ce que j’apprends.',
    status: 'Disponible pour un stage',
    photo: 'assets/img/hubert.jpg',           // <-- TA PHOTO (mets .png ou .jpeg si besoin)
    about: [
      'Étudiant en 3e année d’informatique et télécommunications à l’INSTI Lokossa, orienté développement backend, avec un fort intérêt pour les réseaux et la cybersécurité.',
      'Cofondateur de Reloge, une application de logement étudiant. Je travaille sous Kali Linux : labs DHCP/DNS/NAT, Wireshark, Nmap, CTF. J’ai fait un stage réseaux à la SBEE (câblage, dépannage, GNS3).',
      'J’ai dirigé la GEI-IT pendant deux ans et j’aime partager : exposés, présentation de Nmap au club Digital Innovation, comptes rendus sur GitHub et LinkedIn.'
    ],
    facts: [
      { label: 'Études', value: 'L3 IT, INSTI Lokossa (UNSTIM)' },
      { label: 'Lieu', value: 'Lokossa / Cotonou, Bénin' },
      { label: 'Langues', value: 'Français, fon, goun (maternelles) · anglais, mina, sahoué (intermédiaire)' },
      { label: 'Objectif', value: 'Stage en réseaux / sécurité / backend, puis analyste SOC' }
    ],
    cv: '',                                    // mets 'assets/cv-hubert.pdf' quand ton CV est déposé
    email: { user: 'kocousossouagbo', domain: 'gmail', tld: 'com' },
    whatsapp: '22998922747',
    github: '',                                // ex: 'https://github.com/ton-pseudo'
    linkedin: ''                               // ex: 'https://www.linkedin.com/in/ton-profil'
  },

  terminal: [
    { cmd: 'whoami', out: 'hubert — réseaux · sécurité · backend' },
    { cmd: 'cat focus.txt', out: 'labs Kali, détection d’anomalies, SOC' },
    { cmd: 'status', out: 'ouvert aux stages ✔' }
  ],

  stats: [
    { value: 2, label: 'CTF 2026' },
    { value: 7, label: 'Projets' },
    { value: 4, label: 'Certifications' },
    { value: 97, suffix: '%', label: 'Big Data (Hadoop/Spark)' }
  ],

  skills: [
    { group: 'Réseaux', items: ['DHCP', 'DNS', 'NAT', 'VLAN', 'Routage statique', 'Cisco IOS (CLI)', 'GNS3', 'Packet Tracer', 'Wireshark', 'Câblage T568B'] },
    { group: 'Cybersécurité', items: ['Kali Linux', 'Nmap', 'CTF', 'ARP spoofing', 'MAC Flooding', 'Port Security', 'OverTheWire Bandit'] },
    { group: 'Backend & Web', items: ['PHP', 'MySQL', 'MVC / CRUD', 'SQL', 'Python', 'Java', 'JavaScript', 'HTML/CSS'] },
    { group: 'Outils', items: ['Linux (bash, zsh)', 'Git/GitHub', 'Docker', 'SSH', 'WireGuard', 'VS Code'] },
    { group: 'Embarqué', items: ['ESP32', 'Arduino', 'Proteus', 'GRAFCET'] },
    { group: 'Soft skills', items: ['Leadership', 'Pédagogie', 'Travail d’équipe', 'Rigueur'] }
  ],

  projects: [
    {
      title: 'Reloge', featured: true, image: 'assets/img/projects/reloge.png', fit: 'contain',
      description: 'Application de logement étudiant : trouver et réserver un logement proche du campus, avec photos, visite programmée, paiement Mobile Money ou carte et suivi des réservations. Plus de 50 téléchargements sur le Play Store.',
      tags: ['Mobile', 'Backend'], stack: ['Mobile', 'Réservation', 'Mobile Money'],
      links: [{ label: 'Play Store', url: 'https://play.google.com/store/apps/details?id=com.afrilodge.app' }]
    },
    {
      title: 'Détection d’anomalies réseau', featured: true,
      description: 'Détection d’attaques Wi-Fi/LAN (faux points d’accès, ARP spoofing, scans de ports) avec un score de risque unifié, pour réseaux publics et PME.',
      tags: ['Cybersécurité', 'IA'], stack: ['Python', 'Réseaux', 'IA'],
      links: []
    },
    {
      title: 'Lab dépannage DHCP / DNS / NAT', image: 'assets/img/projects/dhcp-lab.png',
      description: 'Panne DHCP simulée sous Kali (namespaces, veth) : la capture Wireshark montre des DHCP Discover répétés sans aucun Offer. Diagnostic, correction, puis publication du README, des captures et du .pcapng.',
      tags: ['Cybersécurité', 'Réseaux'], stack: ['Linux', 'Wireshark', 'iptables'],
      links: [
        { label: 'Post LinkedIn', url: 'https://lnkd.in/p/eDnHCfnJ' },
        { label: 'GitHub', url: '' }
      ]
    },
    {
      title: 'Interconnexion de deux réseaux (Packet Tracer → GNS3)',
      description: 'Deux réseaux reliés par deux routeurs avec routes statiques, DHCP, DNS et serveur Web. Refait sous GNS3 en ligne de commande Cisco IOS, vérifié avec show ip route. Réalisé pendant mon stage à la SBEE.',
      tags: ['Réseaux'], stack: ['Packet Tracer', 'GNS3', 'Cisco IOS'],
      links: []
    },
    {
      title: 'GPI : gestion de projet institutionnel',
      description: 'Application web de planification, suivi et évaluation de projets : budgets, indicateurs, RACI, Gantt et tableau de bord. Projet de groupe en méthode Scrum.',
      tags: ['Backend'], stack: ['PHP', 'MySQL', 'Scrum'],
      links: []
    },
    {
      title: 'Contrôle de relais ESP32',
      description: 'Interface web authentifiée sur ESP32 (LittleFS, NVS) et accès distant sécurisé via WireGuard et un VPS.',
      tags: ['Embarqué', 'Cybersécurité'], stack: ['ESP32', 'WireGuard', 'VPS'],
      links: []
    },
    {
      title: 'Site de la communauté CCJU',
      description: 'Site responsive pour la Communauté Chrétienne des Jeunes Universitaires : bureau, activités récentes et inscription, en architecture MVC.',
      tags: ['Backend'], stack: ['PHP', 'MVC', 'HTML/CSS'],
      links: []
    }
  ],

  labs: [
    { title: 'Capture Wireshark : DHCP Discover sans réponse', image: 'assets/img/labs/00-wireshark-discover.png',
      caption: 'Trois DHCP Discover en broadcast (0.0.0.0 → 255.255.255.255), aucun Offer en retour : le serveur ne répond pas.' },
    { title: 'Topologie veth + namespace', image: 'assets/img/labs/01-config-veth.png',
      caption: 'Hôte en 192.168.1.1/24, client isolé dans un namespace en 192.168.1.150/24, reliés par une paire veth.' },
    { title: 'dhclient en échec', image: 'assets/img/labs/02-dhclient-sans-reponse.png',
      caption: 'dhclient renvoie des DHCPDISCOVER à intervalles croissants (5, 12, 15 s) sans obtenir de bail.' }
  ],
  labsLink: { label: 'Voir le post LinkedIn', url: 'https://lnkd.in/p/eDnHCfnJ' },

  certifications: [
    { title: 'CSCTF 2026 : Total Warfare', issuer: 'Chronos Security', date: 'Novembre 2026', category: 'Cybersécurité',
      note: 'Participant, équipe Ora_et_Labora (division Seniors). 48 h, plus de 2 000 participants.',
      verify: 'https://certs.chronos-security.ro', verifyLabel: 'ID csctf2026-c0baf21ec5bd8d42' },
    { title: 'L3m0n CTF 2026 Qualifiers', issuer: 'Amrita Vishwa Vidyapeetham', date: 'Novembre 2026', category: 'Cybersécurité',
      note: 'Participant. Code du certificat : L3M0N26-PAR-GKYCB.' },
    { title: 'Big Data : Hadoop et Spark', issuer: 'StudyRaid', date: 'Décembre 2026', category: 'Data',
      note: 'Note finale : 97 %.',
      verify: 'https://app.studyraid.com/certificate/108362/941bf53b-46d6-4de5-a7b7-bdd24c5834fd', verifyLabel: 'Vérifier le certificat' },
    { title: 'Certificat d’excellence Leadership', issuer: 'BSFE-INSTI Lokossa', date: 'Janvier 2026', category: 'Leadership',
      note: '1er responsable de la GEI-IT, Licence 1 et 2 (2024-2026).' }
  ],

  experience: [
    { role: 'Cofondateur', org: 'Reloge', period: 'Depuis 2026',
      points: ['Application de logement étudiant disponible sur le Play Store.', 'Contrats partenaires, pitchs institutionnels et documents PDF générés en Python.'] },
    { role: 'Stagiaire réseaux & télécoms', org: 'SBEE · DSI-TD, Cotonou', period: '7 – 23 janvier 2026',
      points: [
        'Tests de continuité, sertissage de câbles (T568B) et dépannage sur site : conflit d’adresses IP résolu avec ipconfig /release et /renew.',
        'Simulation sous Packet Tracer, puis émulation GNS3 avec routeurs en ligne de commande.',
        'Découverte de l’interconnexion multi-sites : VPN, DMVPN et gestion de la bande passante.'
      ] },
    { role: 'Stagiaire développement web', org: 'Perfect Pro SOFT', period: 'Septembre 2025',
      points: ['Développement web, bases de données et virtualisation.', 'Rapport de stage rédigé et présenté.'] },
    { role: '1er responsable de la GEI-IT', org: 'INSTI Lokossa (BSFE)', period: '2024 – 2026',
      points: ['Coordination de la promotion sur deux années académiques.', 'Certificat d’excellence Leadership.'] },
    { role: 'Membre', org: 'Club Digital Innovation', period: '',
      points: ['Présentation de Nmap (découverte d’hôtes, scan de ports, scripts NSE) avec TP de démonstration.'] },
    { role: 'Encadreur', org: 'Soutien scolaire (Terminale F3)', period: '',
      points: ['Épreuves de Schéma Automatisme (GRAFCET) et soutien en physique.'] },
    { role: 'Président de chorale', org: 'Vie associative', period: '',
      points: ['Responsabilités à l’aumônerie et au CCJU (FEUA).'] }
  ]
};
