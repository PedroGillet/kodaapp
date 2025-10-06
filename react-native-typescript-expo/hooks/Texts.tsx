export function CapitalizeWords(text) {
  if (typeof text !== 'string' || text === null || text === undefined) {
    return "";
  }
  if (text.trim() === "") {
    return "";
  }
  return text.split(/\s+/).map(word => {
    if (word.length === 0) {
      return "";
    }
    return word.charAt(0).toUpperCase() + word.slice(1).toLowerCase();
  }).join(" ");
}

export const PlusJakartaSans_400 = 'PlusJakartaSans_400'; // regular
export const PlusJakartaSans_500 = 'PlusJakartaSans_500'; // medium
export const PlusJakartaSans_600 = 'PlusJakartaSans_600'; // semi-bold
export const PlusJakartaSans_700 = 'PlusJakartaSans_700'; // semi-bold