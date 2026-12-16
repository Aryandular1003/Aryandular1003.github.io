export interface Education {
  institution: string
  shortName: string
  degree: string
  branch: string
  country: string
}

// Only the facts provided: no graduation dates, grades, or awards are listed.
export const education: Education = {
  institution: 'Indian Institute of Information Technology, Bhopal',
  shortName: 'IIIT Bhopal',
  degree: 'Undergraduate program',
  branch: 'Computer Science and Engineering',
  country: 'India',
}
