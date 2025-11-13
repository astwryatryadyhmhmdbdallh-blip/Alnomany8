export const sections = [
  {
    id: 'intro',
    title: 'Epstein-Barr Virus (EBV)',
    icon: '🦠',
    content: {
      subtitle: 'A Common Human Herpesvirus',
      description: 'The Epstein-Barr virus (EBV), also known as human herpesvirus 4 (HHV-4), is one of the most common human viruses. It is a member of the herpesvirus family and is best known as the cause of infectious mononucleosis (mono).',
      keyPoints: [
        'Discovered in 1964 by Michael Epstein and Yvonne Barr',
        'Infects more than 90% of the world\'s population',
        'Remains dormant in the body for life after initial infection',
        'Transmitted primarily through saliva',
        'Associated with several types of cancer'
      ]
    }
  },
  {
    id: 'structure',
    title: 'Virus Structure',
    icon: '⚛️',
    content: {
      subtitle: 'Complex Viral Architecture',
      description: 'EBV has a sophisticated structure consisting of multiple layers, each serving a specific function in the viral lifecycle.',
      keyPoints: [
        'DNA Core: Double-stranded linear DNA genome (~172,000 base pairs)',
        'Capsid: Icosahedral protein shell (125 nm diameter)',
        'Tegument: Protein layer between capsid and envelope',
        'Envelope: Lipid bilayer derived from host cell membrane',
        'Glycoproteins: Surface proteins for cell recognition and entry'
      ],
      components: [
        { name: 'DNA Core', color: '#ef4444', description: 'Contains viral genetic material' },
        { name: 'Capsid', color: '#3b82f6', description: 'Protective protein shell' },
        { name: 'Envelope', color: '#6366f1', description: 'Outer lipid membrane' },
        { name: 'Glycoproteins', color: '#10b981', description: 'Surface attachment proteins' }
      ]
    }
  },
  {
    id: 'transmission',
    title: 'Transmission',
    icon: '🔄',
    content: {
      subtitle: 'How EBV Spreads',
      description: 'EBV is primarily transmitted through bodily fluids, most commonly saliva. Understanding transmission routes is crucial for prevention.',
      keyPoints: [
        'Saliva: Kissing, sharing drinks or utensils',
        'Blood transfusions and organ transplants',
        'Rarely through sexual contact',
        'Mother to child during birth (uncommon)',
        'Incubation period: 4-6 weeks after exposure'
      ],
      prevention: [
        'Avoid sharing drinks, food, or personal items',
        'Practice good hygiene',
        'Avoid kissing or close contact with infected individuals',
        'No vaccine currently available'
      ]
    }
  },
  {
    id: 'symptoms',
    title: 'Symptoms & Diseases',
    icon: '🩺',
    content: {
      subtitle: 'Clinical Manifestations',
      description: 'EBV infection can range from asymptomatic to severe, with various associated conditions.',
      keyPoints: [
        'Infectious Mononucleosis (Mono): Fever, sore throat, fatigue, swollen lymph nodes',
        'Many infections are asymptomatic, especially in children',
        'Symptoms typically last 2-4 weeks',
        'Extreme fatigue can persist for months',
        'Reactivation possible in immunocompromised individuals'
      ],
      associatedDiseases: [
        'Burkitt\'s Lymphoma',
        'Hodgkin\'s Lymphoma',
        'Nasopharyngeal Carcinoma',
        'Post-transplant Lymphoproliferative Disorder',
        'Oral Hairy Leukoplakia',
        'Multiple Sclerosis (possible association)'
      ]
    }
  },
  {
    id: 'diagnosis',
    title: 'Diagnosis & Treatment',
    icon: '💊',
    content: {
      subtitle: 'Medical Management',
      description: 'Diagnosis involves clinical evaluation and laboratory tests. Treatment is primarily supportive.',
      keyPoints: [
        'Monospot Test: Detects heterophile antibodies',
        'EBV-Specific Antibody Tests: VCA, EA, EBNA',
        'Complete Blood Count (CBC): Shows atypical lymphocytes',
        'PCR Testing: Detects viral DNA',
        'Liver Function Tests: May show elevated enzymes'
      ],
      treatment: [
        'No specific antiviral treatment for acute infection',
        'Rest and adequate sleep',
        'Hydration and nutrition',
        'Pain relievers for fever and discomfort',
        'Avoid contact sports (risk of spleen rupture)',
        'Antiviral drugs for severe cases or immunocompromised patients'
      ]
    }
  },
  {
    id: 'research',
    title: 'Current Research',
    icon: '🔬',
    content: {
      subtitle: 'Advancing Our Understanding',
      description: 'Ongoing research aims to develop vaccines, better treatments, and understand EBV\'s role in various diseases.',
      keyPoints: [
        'Vaccine Development: Multiple candidates in clinical trials',
        'Cancer Research: Understanding EBV\'s oncogenic mechanisms',
        'Autoimmune Connections: Investigating links to MS and lupus',
        'Antiviral Therapies: Developing targeted treatments',
        'Latency Mechanisms: Understanding how EBV persists in the body'
      ],
      futureDirections: [
        'Therapeutic vaccines to control latent infection',
        'Targeted immunotherapies for EBV-associated cancers',
        'Better diagnostic tools for early detection',
        'Understanding long-term health impacts'
      ]
    }
  }
];
