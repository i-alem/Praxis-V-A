// Open positions — add, edit or remove jobs here.
// Each job gets its own page at /karriere/<slug>.html
// Optional: openings (number of positions), salaryMax (gross €/month, full-time),
//           pdf (path to a downloadable job ad in /public, shown as a download link)
// sections: the three blocks on the job page (Aufgaben, Anforderungen, Angebot)
export const JOBS = [
    {
        slug:      'heimbesuche-beelitz',
        title:     'Physiotherapeut:in für Heimbesuche in Beelitz',
        location:  'Beelitz bei Berlin',
        hours:     'Minijob, Teil- oder Vollzeit',
        start:     'ab sofort',
        salaryMax: 4800,
        posted:    '2026-12-09',
        pdf:       '/downloads/stellenanzeige-physiotherapeut-beelitz.pdf',
        teaser:    'Du behandelst Bewohner:innen in den Pflegeheimen, die wir in Beelitz und Umgebung betreuen – und auf Wunsch auch Patient:innen in unserer Praxis in Charlottenburg am Lietzensee.',
        address:   { locality: 'Beelitz', region: 'Brandenburg', postalCode: '14547' },
        sections: [
            {
                title: 'Deine Aufgaben',
                items: [
                    'Du behandelst Bewohner:innen in den Pflegeheimen, die wir in Beelitz und Umgebung betreuen.',
                    'Du behandelst Patient:innen in unserer Praxis in Charlottenburg am Lietzensee, wenn du das möchtest.',
                    'Du dokumentierst die Behandlungen auf dem Arbeits-iPad.',
                ],
            },
            {
                title: 'Das bringst du mit',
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
                items: [
                    'Bis zu 4.800 € brutto pro Monat in Vollzeit (40 Stunden pro Woche). In Teilzeit oder im Minijob verdienst du anteilig.',
                    'Du betreust einen festen Patientenstamm in Beelitz und Umgebung, mit kurzen Wegen.',
                    'Du kannst auch in unserer Praxis in Charlottenburg am Lietzensee arbeiten.',
                    'Du vereinbarst die Therapietermine direkt mit deinen Patient:innen. Du bestimmst deine Arbeitszeiten flexibel selbst.',
                    'Sachbezüge von 50 € pro Monat, zum Beispiel für Tankgutscheine, Fitnessstudio oder beides. Die Aufteilung wählst du selbst.',
                    'Gesundheitsförderung von bis zu 600 € pro Jahr. Die Förderung gilt nur für zertifizierte Kurse, zum Beispiel Rückentraining oder Stressprävention.',
                    'Betriebliche Altersvorsorge mit 100 € pro Monat.',
                    'Einmaliger Bonus von 1.000 € nach bestandener Probezeit.',
                    'Zuschuss für Fortbildungen von bis zu 1.000 € pro Jahr.',
                    'Du bekommst ein eigenes Arbeits-iPad für Terminplanung und Dokumentation.',
                ],
            },
        ],
    },
    {
        slug:      'praxis-berlin',
        title:     'Physiotherapeut:in in Charlottenburg am Lietzensee',
        location:  'Berlin-Charlottenburg',
        hours:     'Minijob, Teil- oder Vollzeit',
        start:     'ab sofort',
        salaryMax: 4300,
        posted:    '2026-12-09',
        pdf:       '/downloads/stellenanzeige-physiotherapeut-charlottenburg.pdf',
        teaser:    'Du behandelst Patient:innen in unserer Praxis in Charlottenburg am Lietzensee und bestimmst deine Arbeitszeiten flexibel selbst.',
        address:   { locality: 'Berlin', region: 'Berlin', postalCode: '14057', street: 'Kaiserdamm 9' },
        sections: [
            {
                title: 'Deine Aufgaben',
                items: [
                    'Du behandelst Patient:innen in unserer Praxis in Charlottenburg am Lietzensee.',
                    'Du dokumentierst die Behandlungen auf dem Arbeits-iPad.',
                ],
            },
            {
                title: 'Das bringst du mit',
                items: [
                    'Eine abgeschlossene Ausbildung als Physiotherapeut:in mit staatlicher Anerkennung',
                    'Freude am selbstständigen Arbeiten und an der Arbeit mit Menschen',
                    'Eine sorgfältige und strukturierte Arbeitsweise: Du füllst die Heilmittelverordnungen immer vollständig, korrekt und regelmäßig aus.',
                    'Zertifikate in Manueller Therapie (MT), Manueller Lymphdrainage (MLD) oder Krankengymnastik am Zentralnervensystem (KG-ZNS) sind gern gesehen, aber kein Muss. Berufseinsteiger:innen sind willkommen.',
                ],
            },
            {
                title: 'Das bieten wir dir',
                items: [
                    'Bis zu 4.300 € brutto pro Monat in Vollzeit (40 Stunden pro Woche). In Teilzeit oder im Minijob verdienst du anteilig.',
                    'Du arbeitest in unserer Praxis in Charlottenburg am Lietzensee.',
                    'Du vereinbarst die Therapietermine direkt mit deinen Patient:innen. Du bestimmst deine Arbeitszeiten flexibel selbst.',
                    'Sachbezüge von 50 € pro Monat, zum Beispiel für Tankgutscheine, Fitnessstudio oder beides. Die Aufteilung wählst du selbst.',
                    'Gesundheitsförderung von bis zu 600 € pro Jahr. Die Förderung gilt nur für zertifizierte Kurse, zum Beispiel Rückentraining oder Stressprävention.',
                    'Betriebliche Altersvorsorge mit 100 € pro Monat.',
                    'Einmaliger Bonus von 1.000 € nach bestandener Probezeit.',
                    'Zuschuss für Fortbildungen von bis zu 1.000 € pro Jahr.',
                    'Du bekommst ein eigenes Arbeits-iPad für Terminplanung und Dokumentation.',
                ],
            },
        ],
    },
];
