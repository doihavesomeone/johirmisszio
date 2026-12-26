export function dateToHuString(date: Date): string {
  const months = [
    "január", "február", "március", "április", "május", "június",
    "július", "augusztus", "szeptember", "október", "november", "december"
  ]
  return `${date.getFullYear()}. ${months[date.getMonth()]} ${date.getDate()}.`
}