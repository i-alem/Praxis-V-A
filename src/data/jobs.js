// Open positions — add, edit or remove jobs here.
// Each job gets its own page at /karriere/<slug>.html
export const JOBS = [
    {
        slug:     'heimbesuche-beelitz',
        title:    'Physiotherapeut:in für Heimbesuche (m/w/d)',
        location: 'Beelitz bei Berlin',
        hours:    'Voll-, Teilzeit oder Minijob',
        start:    'ab sofort',
        posted:   '2026-12-01',
        teaser:   'Du behandelst Bewohner:innen in den Pflegeheimen, die wir in Beelitz und Umgebung betreuen – direkt vor Ort in ihrer gewohnten Umgebung.',
        address:  { locality: 'Beelitz', region: 'Brandenburg', postalCode: '14547' },
        cards: [
            {
                title: 'Deine Aufgaben',
                icon:  'tasks',
                items: [
                    'Physiotherapeutische Behandlung von Bewohner:innen in den von uns betreuten Pflegeheimen in Beelitz und Umgebung',
                    'Krankengymnastik, Manuelle Therapie, Lymphdrainage und weitere Heilmittel nach ärztlicher Verordnung',
                    'Dokumentation der Behandlungen per iPad',
                    'Austausch mit Ärzt:innen und Pflegekräften',
                ],
            },
            {
                title: 'Das bringst du mit',
                icon:  'user',
                items: [
                    'Abgeschlossene Ausbildung als Physiotherapeut:in mit staatlicher Anerkennung',
                    'Führerschein der Klasse B',
                    'Freude an selbstständigem Arbeiten und am Umgang mit älteren Menschen',
                    'Zertifikate (z.B. MT, MLD) sind schön, aber kein Muss – Berufseinsteiger:innen sind willkommen',
                ],
            },
            {
                title: 'Das bieten wir dir',
                icon:  'heart',
                items: [
                    'Volle Konzentration auf deine Patient:innen – du machst nur die Dokumentation, um alles Organisatorische kümmern wir uns',
                    'Eigenes iPad für Terminplanung und Dokumentation',
                    'Faire Vergütung plus Zusatzleistungen wie Spritgeld und Fitness-Zuschuss',
                    'Kostenloses Training an unseren Geräten in der Praxis',
                    'Planbare Touren mit kurzen Wegen in der Region',
                    'Unterstützung bei Fortbildungen und ein herzliches Team',
                ],
            },
        ],
    },
    {
        slug:     'praxis-berlin',
        title:    'Physiotherapeut:in in unserer Praxis (m/w/d)',
        location: 'Berlin-Charlottenburg',
        hours:    'Voll-, Teilzeit oder Minijob',
        start:    'ab sofort',
        posted:   '2026-12-01',
        teaser:   'Du arbeitest in unserer modern ausgestatteten Praxis am Kaiserdamm – mit eigenem Gerätebereich und einem herzlichen Team.',
        address:  { locality: 'Berlin', region: 'Berlin', postalCode: '14059', street: 'Kaiserdamm 9' },
        cards: [
            {
                title: 'Deine Aufgaben',
                icon:  'tasks',
                items: [
                    'Physiotherapeutische Behandlung unserer Patient:innen in der Praxis',
                    'Krankengymnastik, Manuelle Therapie, Lymphdrainage, Massage und weitere Heilmittel nach ärztlicher Verordnung',
                    'Krankengymnastik am Gerät mit Physiowall, Beinpresse und Romboflex',
                    'Dokumentation der Behandlungen per iPad',
                ],
            },
            {
                title: 'Das bringst du mit',
                icon:  'user',
                items: [
                    'Abgeschlossene Ausbildung als Physiotherapeut:in mit staatlicher Anerkennung',
                    'Freude an der Arbeit mit Menschen und Teamgeist',
                    'Zuverlässigkeit und eine selbstständige Arbeitsweise',
                    'Zertifikate (z.B. MT, MLD, KGG) sind schön, aber kein Muss – Berufseinsteiger:innen sind willkommen',
                ],
            },
            {
                title: 'Das bieten wir dir',
                icon:  'heart',
                items: [
                    'Volle Konzentration auf deine Patient:innen – du machst nur die Dokumentation, um alles Organisatorische kümmern wir uns',
                    'Eigenes iPad für Terminplanung und Dokumentation',
                    'Faire Vergütung plus Zusatzleistungen wie Spritgeld und Fitness-Zuschuss',
                    'Kostenloses Training an unseren Geräten',
                    'Moderne, helle Praxisräume mit separatem Bad und Dusche für Mitarbeiter:innen',
                    'Unterstützung bei Fortbildungen und ein herzliches Team',
                ],
            },
        ],
    },
];
