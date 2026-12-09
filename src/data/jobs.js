// Open positions — add, edit or remove jobs here.
// Each job gets its own page at /karriere/<slug>.html
// Optional: openings (number of positions), salaryMax (gross €/month, full-time)
export const JOBS = [
    {
        slug:      'heimbesuche-beelitz',
        title:     'Physiotherapeut:in für Heimbesuche (m/w/d)',
        location:  'Beelitz bei Berlin',
        hours:     'Minijob, Teil- oder Vollzeit',
        start:     'ab sofort',
        openings:  2,
        salaryMax: 4680,
        posted:    '2026-12-09',
        teaser:    'Du behandelst Bewohner:innen in den Pflegeheimen, die wir in Beelitz und Umgebung betreuen – und auf Wunsch auch Patient:innen in unserer Praxis in Berlin-Charlottenburg.',
        address:   { locality: 'Beelitz', region: 'Brandenburg', postalCode: '14547' },
        cards: [
            {
                title: 'Deine Aufgaben',
                icon:  'tasks',
                items: [
                    'Du behandelst Bewohner:innen in den Pflegeheimen, die wir in Beelitz und Umgebung betreuen.',
                    'Du behandelst Patient:innen in unserer Praxis in Berlin-Charlottenburg, wenn du das möchtest.',
                    'Du dokumentierst die Behandlungen auf dem iPad.',
                ],
            },
            {
                title: 'Das bringst du mit',
                icon:  'user',
                items: [
                    'Eine abgeschlossene Ausbildung als Physiotherapeut:in mit staatlicher Anerkennung',
                    'Einen Führerschein der Klasse B',
                    'Freude am selbstständigen Arbeiten und an der Arbeit mit älteren Menschen',
                    'Eine sorgfältige und strukturierte Arbeitsweise: Du füllst die Heilmittelverordnungen immer vollständig, korrekt und regelmäßig aus.',
                    'Zertifikate in Manueller Therapie (MT), Manueller Lymphdrainage (MLD) oder Krankengymnastik am Zentralnervensystem (KG-ZNS) sind gern gesehen, aber kein Muss. Berufseinsteiger:innen sind willkommen.',
                ],
            },
            {
                title: 'Das bieten wir dir',
                icon:  'heart',
                items: [
                    'Du verdienst bis zu 4.680 € brutto pro Monat in Vollzeit (40 Stunden pro Woche). In Teilzeit oder im Minijob verdienst du anteilig.',
                    'Du betreust einen festen Patientenstamm in Beelitz und Umgebung, mit kurzen Wegen.',
                    'Du kannst auch in unserer Praxis am Kaiserdamm in Berlin-Charlottenburg arbeiten. Wenn du möchtest, kombinierst du die Heimbesuche mit der Arbeit in der Praxis.',
                    'Du wählst deine Stunden selbst: Minijob, Teilzeit oder Vollzeit.',
                    'Du vereinbarst die Therapietermine direkt mit deinen Patient:innen. So bestimmst du deine Arbeitszeiten flexibel selbst.',
                    'Du erhältst Sachbezüge von 50 € pro Monat, zum Beispiel für Tankgutscheine, Fitnessstudio oder beides. Die Aufteilung wählst du selbst.',
                    'Wir bieten dir eine Gesundheitsförderung von bis zu 600 € pro Jahr. Die Förderung gilt nur für zertifizierte Kurse, zum Beispiel Rückentraining oder Stressprävention.',
                    'Nach 6 Monaten erhältst du einmalig einen Bonus von 1.000 €.',
                    'Wir unterstützen deine Fortbildungen finanziell. Die Höhe vereinbaren wir individuell mit dir.',
                    'Du bekommst ein eigenes iPad für Terminplanung und Dokumentation.',
                ],
            },
        ],
    },
    {
        slug:      'praxis-berlin',
        title:     'Physiotherapeut:in in unserer Praxis (m/w/d)',
        location:  'Berlin-Charlottenburg',
        hours:     'Minijob, Teil- oder Vollzeit',
        start:     'ab sofort',
        salaryMax: 4680,
        posted:    '2026-12-09',
        teaser:    'Du arbeitest in unserer modern ausgestatteten Praxis am Kaiserdamm – mit eigenem Gerätebereich und einem herzlichen Team.',
        address:   { locality: 'Berlin', region: 'Berlin', postalCode: '14057', street: 'Kaiserdamm 9' },
        cards: [
            {
                title: 'Deine Aufgaben',
                icon:  'tasks',
                items: [
                    'Du behandelst Patient:innen in unserer Praxis am Kaiserdamm in Berlin-Charlottenburg.',
                    'Du setzt Krankengymnastik, Manuelle Therapie, Lymphdrainage und weitere Heilmittel nach ärztlicher Verordnung ein.',
                    'Du trainierst mit deinen Patient:innen an unseren Geräten: Physiowall, Beinpresse und Romboflex.',
                    'Du dokumentierst die Behandlungen auf dem iPad.',
                ],
            },
            {
                title: 'Das bringst du mit',
                icon:  'user',
                items: [
                    'Eine abgeschlossene Ausbildung als Physiotherapeut:in mit staatlicher Anerkennung',
                    'Freude am selbstständigen Arbeiten und an der Arbeit mit Menschen',
                    'Eine sorgfältige und strukturierte Arbeitsweise: Du füllst die Heilmittelverordnungen immer vollständig, korrekt und regelmäßig aus.',
                    'Zertifikate in Manueller Therapie (MT), Manueller Lymphdrainage (MLD) oder Krankengymnastik am Zentralnervensystem (KG-ZNS) sind gern gesehen, aber kein Muss. Berufseinsteiger:innen sind willkommen.',
                ],
            },
            {
                title: 'Das bieten wir dir',
                icon:  'heart',
                items: [
                    'Du verdienst bis zu 4.680 € brutto pro Monat in Vollzeit (40 Stunden pro Woche). In Teilzeit oder im Minijob verdienst du anteilig.',
                    'Du wählst deine Stunden selbst: Minijob, Teilzeit oder Vollzeit.',
                    'Du vereinbarst die Therapietermine direkt mit deinen Patient:innen. So bestimmst du deine Arbeitszeiten flexibel selbst.',
                    'Du erhältst Sachbezüge von 50 € pro Monat, zum Beispiel für Tankgutscheine, Fitnessstudio oder beides. Die Aufteilung wählst du selbst.',
                    'Wir bieten dir eine Gesundheitsförderung von bis zu 600 € pro Jahr. Die Förderung gilt nur für zertifizierte Kurse, zum Beispiel Rückentraining oder Stressprävention.',
                    'Nach 6 Monaten erhältst du einmalig einen Bonus von 1.000 €.',
                    'Wir unterstützen deine Fortbildungen finanziell. Die Höhe vereinbaren wir individuell mit dir.',
                    'Du bekommst ein eigenes iPad für Terminplanung und Dokumentation.',
                    'Du trainierst kostenlos an unseren Geräten.',
                    'Moderne, helle Praxisräume mit separatem Bad und Dusche für Mitarbeiter:innen',
                ],
            },
        ],
    },
];
