/**
 * Andaman and Nicobar Islands Departments organized by sections
 * Used for RTI department listing page
 * Structure matches Telangana/Delhi format for consistent rendering
 */

export interface DepartmentSection {
  category: string;
  items: string[];
}

export const andamanAndNicobarDepartments: DepartmentSection[] = [
  {
    category: 'RTI Andaman and Nicobar General Administration & Home Affairs',
    items: [
      'RTI Andaman and Nicobar Chief Secretariat',
      'RTI Andaman and Nicobar General Administration Department',
      'RTI Andaman and Nicobar Home Department',
      'RTI Andaman and Nicobar Police Department',
      'RTI Andaman and Nicobar Law & Judiciary Department',
      'RTI Andaman and Nicobar Disaster Management Department',
      'RTI Andaman and Nicobar Election Department',
    ],
  },
  {
    category: 'RTI Andaman and Nicobar Finance, Planning & Revenue',
    items: [
      'RTI Andaman and Nicobar Finance Department',
      'RTI Andaman and Nicobar Planning Department',
      'RTI Andaman and Nicobar Revenue Department',
      'RTI Andaman and Nicobar Registration & Stamps Department',
      'RTI Andaman and Nicobar Treasuries & Accounts Department',
    ],
  },
  {
    category: 'RTI Andaman and Nicobar Education & Skill Development',
    items: [
      'RTI Andaman and Nicobar Directorate of Education',
      'RTI Andaman and Nicobar Directorate of Higher Education',
      'RTI Andaman and Nicobar Directorate of Skill Development',
      'RTI Andaman and Nicobar Science & Technology Department',
    ],
  },
  {
    category: 'RTI Andaman and Nicobar Health & Medical Services',
    items: [
      'RTI Andaman and Nicobar Directorate of Health Services',
      'RTI Andaman and Nicobar AYUSH Department',
      'RTI Andaman and Nicobar ANIIMS (Medical College)',
    ],
  },
  {
    category: 'RTI Andaman and Nicobar Infrastructure & Utilities',
    items: [
      'RTI Andaman and Nicobar Andaman Public Works Department (APWD)',
      'RTI Andaman and Nicobar Electricity Department',
      'RTI Andaman and Nicobar Public Health Engineering Department (PHED)',
      'RTI Andaman and Nicobar Transport Department',
      'RTI Andaman and Nicobar Directorate of Shipping Services',
    ],
  },
  {
    category: 'RTI Andaman and Nicobar Agriculture & Allied Departments',
    items: [
      'RTI Andaman and Nicobar Directorate of Agriculture',
      'RTI Andaman and Nicobar Directorate of Horticulture',
      'RTI Andaman and Nicobar Directorate of Fisheries',
      'RTI Andaman and Nicobar Directorate of Animal Husbandry & Veterinary Services',
    ],
  },
  {
    category: 'RTI Andaman and Nicobar Industries & Tourism',
    items: [
      'RTI Andaman and Nicobar Directorate of Industries',
      'RTI Andaman and Nicobar Directorate of Tourism',
    ],
  },
  {
    category: 'RTI Andaman and Nicobar Environment & Forest',
    items: [
      'RTI Andaman and Nicobar Department of Environment & Forests',
      'RTI Andaman and Nicobar Pollution Control Committee',
    ],
  },
  {
    category: 'RTI Andaman and Nicobar Social Welfare & Employment',
    items: [
      'RTI Andaman and Nicobar Directorate of Social Welfare',
      'RTI Andaman and Nicobar Directorate of Tribal Welfare',
      'RTI Andaman and Nicobar Directorate of Women & Child Development',
      'RTI Andaman and Nicobar Labour Department',
      'RTI Andaman and Nicobar Employment & Training Department',
    ],
  },
  {
    category: 'RTI Andaman and Nicobar Information Technology & Media',
    items: [
      'RTI Andaman and Nicobar Information Technology Department',
      'RTI Andaman and Nicobar Directorate of Economics & Statistics',
      'RTI Andaman and Nicobar Information, Publicity & Tourism Department',
    ],
  },
  {
    category: 'RTI Andaman and Nicobar Local Bodies & RTI Authorities',
    items: [
      'RTI Andaman and Nicobar Municipal Council, Port Blair',
      'RTI Andaman and Nicobar Zilla Parishad, South Andaman',
      'RTI Andaman and Nicobar Zilla Parishad, North & Middle Andaman',
      'RTI Andaman and Nicobar Zilla Parishad, Nicobar',
    ],
  },
  {
    category: 'RTI Andaman and Nicobar State Information Commission',
    items: [
      'RTI Andaman and Nicobar State Information Commission',
    ],
  },
];

// Export for Rajasthan (alias) — use Andaman and Nicobar departments for this build
export const rajasthanDepartments: DepartmentSection[] = andamanAndNicobarDepartments;

