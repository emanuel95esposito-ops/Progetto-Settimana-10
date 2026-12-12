// l'API dà la direzione DA CUI soffia il vento, in gradi: 0 è Nord,
// 90 Est, 180 Sud, 270 Ovest. La rosa ha otto settori da 45°, e
// l'arrotondamento fa sì che ogni nome copra i 22,5° prima e dopo
const ROSA = ['N', 'NE', 'E', 'SE', 'S', 'SO', 'O', 'NO'];

// il resto della divisione serve per i gradi oltre 337,5: arrotondano
// a 8, che nella rosa non esiste, e devono tornare a 0 cioè Nord
export const puntoCardinale = (gradi) => ROSA[Math.round(gradi / 45) % 8];

// con units=metric l'API manda metri al secondo: un m/s sono 3,6 km/h
export const kmOrari = (ms) => Math.round(ms * 3.6);