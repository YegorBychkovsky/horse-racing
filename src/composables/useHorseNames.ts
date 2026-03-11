const HORSE_NAMES = [
  'Ada Lovelace',
  'Grace Hopper',
  'Margaret Hamilton',
  'Joan Clarke',
  'Katherine Johnson',
  'Dorothy Vaughan',
  'Mary Jackson',
  'Hedy Lamarr',
  'Radia Perlman',
  'Carol Shaw',
  'Anita Borg',
  'Frances Allen',
  'Barbara Liskov',
  'Shafi Goldwasser',
  'Karen Spärck Jones',
  'Jean Sammet',
  'Adele Goldberg',
  'Sister Mary Kenneth Keller',
  'Elizabeth Feinler',
  'Roberta Williams',
]

export function getHorseNames(): string[] {
  return [...HORSE_NAMES]
}
