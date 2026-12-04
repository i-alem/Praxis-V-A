// Echte Google-Bewertungen (Google Maps, Stand Dezember 2026)
// Texte unverändert übernommen, Namen auf Vorname + Initial gekürzt
export const reviews = [
    {
        name: "Mark R.",
        rating: 5,
        comment: "Ich war mit meiner 11 jährigen Tochter hier, wegen eines Knie Problems und bin sehr zufrieden. Die beiden haben sich gut verstanden. Es wird individuell auf die Beschwerden eingegangen, behutsam vorgegangen dann aber auch bei den Übungen gefordert.",
        date: "Nov. 2026"
    },
    {
        name: "Melanie S.",
        rating: 5,
        comment: "Super Physiotherapeutin! Sie hat schnell erkannt, wo die Probleme liegen, und das Krafttraining und die manuelle Therapie gezielt darauf abgestimmt. Sie korrigiert sehr genau und nimmt meine Beschwerden wirklich ernst.",
        date: "Okt. 2026"
    },
    {
        name: "Phillip T.",
        rating: 5,
        comment: "Sehr gute Physiotherapeutin mit schönen Räumlichkeiten. Bin sehr zufrieden.",
        date: "Nov. 2026"
    },
    {
        name: "Pamela K.",
        rating: 5,
        comment: "Tolle Praxis! Habe schnell einen Termin bekommen. Sehr kompetente Therapeutin, sie nimmt sich die Zeit für einen! Die Geräte sind sehr hochwertig und chic! Alles in allem fantastisch! Ich freue mich auf meine weiteren Termine dort.",
        date: "Okt. 2026"
    },
    {
        name: "Heyo H.",
        rating: 5,
        comment: "Ganz klar 5 Sterne! Bin super zufrieden mit der Betreuung, sehr freundlich und kompetent! Dankeschön!",
        date: "Nov. 2026"
    },
    {
        name: "Julius D.",
        rating: 5,
        comment: "Ich bin sehr zufrieden mit der Physiotherapie und meine Beschwerden werden immer weniger. Ich habe auch Übungen für zu Hause bekommen. Ich kann die Praxis gut empfehlen!",
        date: "Okt. 2026"
    },
    {
        name: "Sophia R.",
        rating: 5,
        comment: "Super tolle Physiotherapeutin!",
        date: "Okt. 2026"
    },
    {
        name: "Ricardo V.",
        rating: 5,
        comment: "Super Service",
        date: "Juni 2026"
    }
];

// Helper function to generate star SVGs
export function generateStars(rating) {
    return Array.from({ length: 5 }, (_, index) => {
        if (index < rating) {
            return '<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
        } else {
            return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 2l3.09 6.26L22 9.27l-5 4.87 1.18 6.88L12 17.77l-6.18 3.25L7 14.14 2 9.27l6.91-1.01L12 2z"/></svg>';
        }
    }).join('');
}