export interface Interaction {
  id: string;
  type: 'call' | 'chat';
  agentName: string;
  customerName: string;
  date: string;
  duration: string;
  overallScore: number;
  status: 'passed' | 'failed' | 'review';
  category: string;
  transcript: Message[];
  scorecard: ScorecardItem[];
}

export interface Message {
  id: string;
  sender: 'agent' | 'customer';
  text: string;
  timestamp: string;
}

export interface ScorecardItem {
  id: string;
  category: string;
  criterion: string;
  status: 'pass' | 'fail' | 'na';
  aiScore: 'pass' | 'fail' | 'na';
  humanOverride?: 'pass' | 'fail' | 'na';
  reasoning: string;
  evidence: string;
  transcriptReference: string;
}

export interface Scorecard {
  id: string;
  name: string;
  description: string;
  categories: {
    name: string;
    criteria: string[];
  }[];
  usageCount: number;
  lastModified: string;
}

export interface CoachingPlan {
  id: string;
  agentName: string;
  agentId: string;
  status: 'active' | 'completed' | 'pending';
  focusAreas: string[];
  recentScore: number;
  trend: 'improving' | 'declining' | 'stable';
  sessionsCompleted: number;
  totalSessions: number;
  nextSession: string;
}

export const sampleInteractions: Interaction[] = [
  {
    id: '1',
    type: 'call',
    agentName: 'Sarah Johnson',
    customerName: 'John Smith',
    date: '2024-01-15',
    duration: '8:32',
    overallScore: 92,
    status: 'passed',
    category: 'Technical Support',
    transcript: [
      {
        id: 'm1',
        sender: 'agent',
        text: 'Good morning! Thank you for calling TechSupport. My name is Sarah. How can I help you today?',
        timestamp: '09:00:00'
      },
      {
        id: 'm2',
        sender: 'customer',
        text: 'Hi Sarah, I\'m having trouble connecting my printer to my computer. It was working fine yesterday.',
        timestamp: '09:00:15'
      },
      {
        id: 'm3',
        sender: 'agent',
        text: 'I understand how frustrating that can be. I\'ll be happy to help you get your printer connected. Can you tell me what type of printer you have?',
        timestamp: '09:00:30'
      },
      {
        id: 'm4',
        sender: 'customer',
        text: 'It\'s an HP LaserJet Pro.',
        timestamp: '09:00:45'
      },
      {
        id: 'm5',
        sender: 'agent',
        text: 'Perfect. Let\'s start by checking if your printer is showing up in your devices. Can you open your Settings and go to Devices?',
        timestamp: '09:01:00'
      },
      {
        id: 'm6',
        sender: 'customer',
        text: 'Okay, I\'m there now.',
        timestamp: '09:01:30'
      },
      {
        id: 'm7',
        sender: 'agent',
        text: 'Great! Do you see your printer listed under Printers & Scanners?',
        timestamp: '09:01:35'
      },
      {
        id: 'm8',
        sender: 'customer',
        text: 'Yes, I see it but it says "Offline".',
        timestamp: '09:02:00'
      },
      {
        id: 'm9',
        sender: 'agent',
        text: 'That\'s helpful information. Let\'s try a few steps to bring it back online. First, can you turn off your printer, wait 10 seconds, and turn it back on?',
        timestamp: '09:02:15'
      },
      {
        id: 'm10',
        sender: 'customer',
        text: 'Done. It\'s back on now.',
        timestamp: '09:03:00'
      },
      {
        id: 'm11',
        sender: 'agent',
        text: 'Excellent. Now, right-click on the printer in your settings and select "Set as default printer". Then try printing a test page.',
        timestamp: '09:03:10'
      },
      {
        id: 'm12',
        sender: 'customer',
        text: 'It\'s printing! Thank you so much, Sarah!',
        timestamp: '09:04:30'
      },
      {
        id: 'm13',
        sender: 'agent',
        text: 'Wonderful! I\'m so glad we could resolve this for you. Is there anything else I can help you with today?',
        timestamp: '09:04:45'
      },
      {
        id: 'm14',
        sender: 'customer',
        text: 'No, that\'s everything. Thanks again!',
        timestamp: '09:05:00'
      },
      {
        id: 'm15',
        sender: 'agent',
        text: 'You\'re very welcome! Have a great day, and feel free to call us if you need any further assistance.',
        timestamp: '09:05:10'
      }
    ],
    scorecard: [
      {
        id: 's1',
        category: 'Opening',
        criterion: 'Proper greeting and introduction',
        status: 'pass',
        aiScore: 'pass',
        reasoning: 'Agent provided a clear greeting, identified themselves, and offered assistance.',
        evidence: 'Good morning! Thank you for calling TechSupport. My name is Sarah. How can I help you today?',
        transcriptReference: 'm1'
      },
      {
        id: 's2',
        category: 'Empathy',
        criterion: 'Acknowledged customer frustration',
        status: 'pass',
        aiScore: 'pass',
        reasoning: 'Agent demonstrated empathy by acknowledging the customer\'s frustration.',
        evidence: 'I understand how frustrating that can be.',
        transcriptReference: 'm3'
      },
      {
        id: 's3',
        category: 'Problem Solving',
        criterion: 'Asked clarifying questions',
        status: 'pass',
        aiScore: 'pass',
        reasoning: 'Agent asked relevant questions to understand the issue and troubleshoot effectively.',
        evidence: 'Can you tell me what type of printer you have?',
        transcriptReference: 'm3'
      },
      {
        id: 's4',
        category: 'Problem Solving',
        criterion: 'Provided clear instructions',
        status: 'pass',
        aiScore: 'pass',
        reasoning: 'Agent gave step-by-step instructions that were easy to follow.',
        evidence: 'Let\'s start by checking if your printer is showing up in your devices. Can you open your Settings and go to Devices?',
        transcriptReference: 'm5'
      },
      {
        id: 's5',
        category: 'Resolution',
        criterion: 'Resolved the issue',
        status: 'pass',
        aiScore: 'pass',
        reasoning: 'The customer\'s problem was successfully resolved.',
        evidence: 'It\'s printing! Thank you so much, Sarah!',
        transcriptReference: 'm12'
      },
      {
        id: 's6',
        category: 'Closing',
        criterion: 'Asked if anything else needed',
        status: 'pass',
        aiScore: 'pass',
        reasoning: 'Agent checked if customer had any other questions before ending the call.',
        evidence: 'Is there anything else I can help you with today?',
        transcriptReference: 'm13'
      },
      {
        id: 's7',
        category: 'Closing',
        criterion: 'Professional closing statement',
        status: 'pass',
        aiScore: 'pass',
        reasoning: 'Agent ended the call professionally and invited future contact.',
        evidence: 'You\'re very welcome! Have a great day, and feel free to call us if you need any further assistance.',
        transcriptReference: 'm15'
      },
      {
        id: 's8',
        category: 'Compliance',
        criterion: 'No unauthorized promises',
        status: 'pass',
        aiScore: 'pass',
        reasoning: 'Agent did not make any promises outside their authority.',
        evidence: 'No instances found in transcript.',
        transcriptReference: ''
      }
    ]
  },
  {
    id: '2',
    type: 'chat',
    agentName: 'Mike Chen',
    customerName: 'Emily Davis',
    date: '2024-01-15',
    duration: '12:45',
    overallScore: 68,
    status: 'failed',
    category: 'Billing',
    transcript: [
      {
        id: 'm1',
        sender: 'customer',
        text: 'I was charged twice for my last order!',
        timestamp: '14:30:00'
      },
      {
        id: 'm2',
        sender: 'agent',
        text: 'Let me check that.',
        timestamp: '14:30:45'
      },
      {
        id: 'm3',
        sender: 'customer',
        text: 'This is really frustrating. I need this fixed now.',
        timestamp: '14:31:00'
      },
      {
        id: 'm4',
        sender: 'agent',
        text: 'I see two charges of $49.99 on your account.',
        timestamp: '14:32:30'
      },
      {
        id: 'm5',
        sender: 'customer',
        text: 'Yes! I only ordered once. Can you refund one?',
        timestamp: '14:32:45'
      },
      {
        id: 'm6',
        sender: 'agent',
        text: 'I\'ll process a refund. It will take 5-7 business days.',
        timestamp: '14:33:00'
      },
      {
        id: 'm7',
        sender: 'customer',
        text: 'That long? This was your error!',
        timestamp: '14:33:15'
      },
      {
        id: 'm8',
        sender: 'agent',
        text: 'That\'s our standard refund timeframe.',
        timestamp: '14:33:30'
      },
      {
        id: 'm9',
        sender: 'customer',
        text: 'Fine. I guess I have no choice.',
        timestamp: '14:33:45'
      },
      {
        id: 'm10',
        sender: 'agent',
        text: 'Anything else?',
        timestamp: '14:34:00'
      },
      {
        id: 'm11',
        sender: 'customer',
        text: 'No.',
        timestamp: '14:34:10'
      },
      {
        id: 'm12',
        sender: 'agent',
        text: 'Okay bye.',
        timestamp: '14:34:15'
      }
    ],
    scorecard: [
      {
        id: 's1',
        category: 'Opening',
        criterion: 'Proper greeting and introduction',
        status: 'fail',
        aiScore: 'fail',
        reasoning: 'Agent did not provide a proper greeting or introduction.',
        evidence: 'Let me check that.',
        transcriptReference: 'm2'
      },
      {
        id: 's2',
        category: 'Empathy',
        criterion: 'Acknowledged customer frustration',
        status: 'fail',
        aiScore: 'fail',
        reasoning: 'Agent failed to acknowledge or address the customer\'s frustration.',
        evidence: 'This is really frustrating. I need this fixed now. [No empathy shown in response]',
        transcriptReference: 'm3'
      },
      {
        id: 's3',
        category: 'Problem Solving',
        criterion: 'Explained the situation clearly',
        status: 'pass',
        aiScore: 'pass',
        reasoning: 'Agent identified and communicated the billing error.',
        evidence: 'I see two charges of $49.99 on your account.',
        transcriptReference: 'm4'
      },
      {
        id: 's4',
        category: 'Problem Solving',
        criterion: 'Took ownership of company error',
        status: 'fail',
        aiScore: 'fail',
        reasoning: 'Agent did not acknowledge the company\'s error or apologize.',
        evidence: 'That\'s our standard refund timeframe. [No apology for the error]',
        transcriptReference: 'm8'
      },
      {
        id: 's5',
        category: 'Resolution',
        criterion: 'Resolved the issue',
        status: 'pass',
        aiScore: 'pass',
        reasoning: 'Agent initiated the refund process.',
        evidence: 'I\'ll process a refund.',
        transcriptReference: 'm6'
      },
      {
        id: 's6',
        category: 'Closing',
        criterion: 'Professional closing statement',
        status: 'fail',
        aiScore: 'fail',
        reasoning: 'Agent ended the conversation abruptly and unprofessionally.',
        evidence: 'Okay bye.',
        transcriptReference: 'm12'
      }
    ]
  },
  {
    id: '3',
    type: 'call',
    agentName: 'Jessica Martinez',
    customerName: 'Robert Brown',
    date: '2024-01-14',
    duration: '15:20',
    overallScore: 88,
    status: 'passed',
    category: 'Sales',
    transcript: [
      {
        id: 'm1',
        sender: 'agent',
        text: 'Hello! This is Jessica from Premium Solutions. Is this a good time to talk?',
        timestamp: '10:00:00'
      },
      {
        id: 'm2',
        sender: 'customer',
        text: 'Sure, I have a few minutes.',
        timestamp: '10:00:10'
      },
      {
        id: 'm3',
        sender: 'agent',
        text: 'Great! I\'m calling to tell you about our new business package that could help streamline your operations.',
        timestamp: '10:00:20'
      }
    ],
    scorecard: [
      {
        id: 's1',
        category: 'Opening',
        criterion: 'Proper greeting and introduction',
        status: 'pass',
        aiScore: 'pass',
        reasoning: 'Agent provided clear greeting and asked permission to continue.',
        evidence: 'Hello! This is Jessica from Premium Solutions. Is this a good time to talk?',
        transcriptReference: 'm1'
      }
    ]
  },
  {
    id: '4',
    type: 'chat',
    agentName: 'David Kim',
    customerName: 'Lisa Anderson',
    date: '2024-01-14',
    duration: '6:15',
    overallScore: 95,
    status: 'passed',
    category: 'Technical Support',
    transcript: [
      {
        id: 'm1',
        sender: 'customer',
        text: 'Hi, I forgot my password',
        timestamp: '11:00:00'
      },
      {
        id: 'm2',
        sender: 'agent',
        text: 'Hello! I\'m David, and I\'ll be happy to help you reset your password. For security purposes, can you verify your email address?',
        timestamp: '11:00:15'
      }
    ],
    scorecard: [
      {
        id: 's1',
        category: 'Opening',
        criterion: 'Proper greeting and introduction',
        status: 'pass',
        aiScore: 'pass',
        reasoning: 'Agent provided greeting and proper security verification.',
        evidence: 'Hello! I\'m David, and I\'ll be happy to help you reset your password.',
        transcriptReference: 'm2'
      }
    ]
  },
  {
    id: '5',
    type: 'call',
    agentName: 'Sarah Johnson',
    customerName: 'Mark Wilson',
    date: '2024-01-13',
    duration: '20:10',
    overallScore: 75,
    status: 'review',
    category: 'Technical Support',
    transcript: [
      {
        id: 'm1',
        sender: 'agent',
        text: 'Good afternoon, this is Sarah from TechSupport. How may I assist you?',
        timestamp: '15:00:00'
      },
      {
        id: 'm2',
        sender: 'customer',
        text: 'My internet keeps disconnecting every few minutes.',
        timestamp: '15:00:15'
      }
    ],
    scorecard: [
      {
        id: 's1',
        category: 'Opening',
        criterion: 'Proper greeting and introduction',
        status: 'pass',
        aiScore: 'pass',
        reasoning: 'Agent provided proper greeting.',
        evidence: 'Good afternoon, this is Sarah from TechSupport.',
        transcriptReference: 'm1'
      }
    ]
  }
];

export const sampleScorecards: Scorecard[] = [
  {
    id: 'sc1',
    name: 'Technical Support Standard',
    description: 'Standard QA criteria for technical support interactions',
    categories: [
      {
        name: 'Opening',
        criteria: ['Proper greeting and introduction', 'Asked how they can help']
      },
      {
        name: 'Empathy',
        criteria: ['Acknowledged customer frustration', 'Used positive language']
      },
      {
        name: 'Problem Solving',
        criteria: ['Asked clarifying questions', 'Provided clear instructions', 'Verified understanding']
      },
      {
        name: 'Resolution',
        criteria: ['Resolved the issue', 'Confirmed customer satisfaction']
      },
      {
        name: 'Closing',
        criteria: ['Asked if anything else needed', 'Professional closing statement']
      },
      {
        name: 'Compliance',
        criteria: ['No unauthorized promises', 'Followed security protocols']
      }
    ],
    usageCount: 1247,
    lastModified: '2024-01-10'
  },
  {
    id: 'sc2',
    name: 'Sales Call Quality',
    description: 'QA scorecard for outbound sales calls',
    categories: [
      {
        name: 'Opening',
        criteria: ['Professional introduction', 'Asked permission to continue', 'Clear purpose stated']
      },
      {
        name: 'Discovery',
        criteria: ['Asked about customer needs', 'Active listening', 'Identified pain points']
      },
      {
        name: 'Presentation',
        criteria: ['Tailored solution to needs', 'Clear value proposition', 'Addressed objections']
      },
      {
        name: 'Closing',
        criteria: ['Clear next steps', 'Scheduled follow-up', 'Professional goodbye']
      }
    ],
    usageCount: 856,
    lastModified: '2024-01-08'
  },
  {
    id: 'sc3',
    name: 'Billing & Account Management',
    description: 'Specialized scorecard for billing and account inquiries',
    categories: [
      {
        name: 'Opening',
        criteria: ['Proper greeting', 'Verified account security']
      },
      {
        name: 'Issue Handling',
        criteria: ['Clearly explained charges', 'Took ownership of errors', 'Offered solutions']
      },
      {
        name: 'Resolution',
        criteria: ['Resolved billing issue', 'Confirmed resolution with customer']
      }
    ],
    usageCount: 623,
    lastModified: '2024-01-12'
  }
];

export const sampleCoachingPlans: CoachingPlan[] = [
  {
    id: 'cp1',
    agentName: 'Mike Chen',
    agentId: 'agent-002',
    status: 'active',
    focusAreas: ['Empathy', 'Professional Closing', 'Acknowledgment of Customer Frustration'],
    recentScore: 68,
    trend: 'stable',
    sessionsCompleted: 2,
    totalSessions: 6,
    nextSession: '2024-01-18'
  },
  {
    id: 'cp2',
    agentName: 'Tom Bradley',
    agentId: 'agent-005',
    status: 'active',
    focusAreas: ['Product Knowledge', 'Clear Instructions'],
    recentScore: 72,
    trend: 'improving',
    sessionsCompleted: 4,
    totalSessions: 6,
    nextSession: '2024-01-17'
  },
  {
    id: 'cp3',
    agentName: 'Rachel Green',
    agentId: 'agent-008',
    status: 'pending',
    focusAreas: ['Time Management', 'Efficient Problem Resolution'],
    recentScore: 79,
    trend: 'declining',
    sessionsCompleted: 0,
    totalSessions: 4,
    nextSession: '2024-01-20'
  },
  {
    id: 'cp4',
    agentName: 'Alex Thompson',
    agentId: 'agent-011',
    status: 'completed',
    focusAreas: ['Compliance', 'Security Protocols'],
    recentScore: 91,
    trend: 'improving',
    sessionsCompleted: 6,
    totalSessions: 6,
    nextSession: 'N/A'
  }
];
