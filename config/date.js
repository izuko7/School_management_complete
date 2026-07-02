import dayjs from "dayjs";
import 'dayjs/locale/fr.js';


// Locale française
dayjs.locale('fr');

// la date et l'heure du jour
export const now = ()=>  dayjs().format('DD/MM/YYYY HH:mm:ss');


// date personnalisé (formatage)
export const formaterDate = (date) => dayjs(date).format('DD/MM/YYYY');


export default dayjs;