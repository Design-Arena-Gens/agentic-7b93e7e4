'use client';

import { useState } from 'react';
import { Search, BookOpen, FileText, Scale, Calculator, Building2, ChevronRight, ChevronDown } from 'lucide-react';

interface LawSection {
  id: string;
  title: string;
  description: string;
  content: string[];
  subsections?: {
    title: string;
    points: string[];
  }[];
}

const accountingLaws: LawSection[] = [
  {
    id: 'companies-act',
    title: 'Companies Act, 2013',
    description: 'Comprehensive law governing company formation, management, and accounting requirements',
    content: [
      'Section 128: Books of Account - Every company shall prepare and keep books of account and other relevant books and papers and financial statements for every financial year.',
      'Section 129: Financial Statements - Financial statements shall give a true and fair view of the state of affairs of the company.',
      'Section 133: Central Government to prescribe accounting standards in consultation with NFRA.',
      'Section 134: Financial Statement, Board\'s Report - Directors are responsible for preparation of financial statements.',
      'Section 137: Copy of financial statement to be filed with Registrar within 30 days of AGM.',
    ],
    subsections: [
      {
        title: 'Key Accounting Provisions',
        points: [
          'Books of account must be kept on accrual basis and according to double-entry system',
          'Books to be kept at registered office or other place in India',
          'Books must be preserved for 8 years',
          'Financial statements include Balance Sheet, Profit & Loss Account, Cash Flow Statement',
          'All companies must comply with Indian Accounting Standards (Ind AS) or AS as applicable',
        ],
      },
    ],
  },
  {
    id: 'gst-act',
    title: 'Goods and Services Tax (GST) Act, 2017',
    description: 'Unified indirect tax law for goods and services across India',
    content: [
      'Section 35: Maintenance of accounts by registered person - Every registered person shall keep and maintain accounts as prescribed.',
      'Section 36: Period of retention of accounts - Records and accounts must be retained for 72 months.',
      'Section 37: Furnishing details of outward supplies - GSTR-1 filing requirements.',
      'Section 38: Furnishing details of inward supplies - GSTR-2 provisions.',
      'Section 39: Furnishing of returns - Monthly/Quarterly return filing mandatory.',
    ],
    subsections: [
      {
        title: 'GST Rates and Slabs',
        points: [
          '0% - Essential items (food grains, fresh vegetables)',
          '5% - Essential goods (edible oils, sugar, tea, coffee)',
          '12% - Standard goods (computers, processed food)',
          '18% - Most goods and services',
          '28% - Luxury goods (cars, tobacco, aerated drinks)',
        ],
      },
      {
        title: 'Compliance Requirements',
        points: [
          'GSTR-1: Details of outward supplies - Monthly/Quarterly',
          'GSTR-3B: Summary return - Monthly',
          'GSTR-9: Annual return',
          'E-invoicing mandatory for turnover above ₹5 crores',
          'E-way bill for inter-state movement of goods above ₹50,000',
        ],
      },
    ],
  },
  {
    id: 'income-tax',
    title: 'Income Tax Act, 1961',
    description: 'Tax law governing income taxation and TDS provisions',
    content: [
      'Section 44AA: Maintenance of accounts by certain persons carrying on profession or business.',
      'Section 44AB: Audit of accounts of certain persons carrying on business or profession.',
      'Section 115BAA: Domestic companies can opt for 22% tax rate (effective 25.17% with surcharge and cess).',
      'Section 194A: TDS on interest other than interest on securities.',
      'Section 194C: TDS on payment to contractors and sub-contractors.',
    ],
    subsections: [
      {
        title: 'Tax Audit Requirements',
        points: [
          'Business turnover exceeding ₹1 crore (₹10 crore for cash transactions less than 5%)',
          'Professional receipts exceeding ₹50 lakhs',
          'Tax audit report in Form 3CA/3CB and 3CD',
          'Due date: 30th September (31st October for transfer pricing cases)',
        ],
      },
      {
        title: 'Book Maintenance Requirements',
        points: [
          'Cash basis: If turnover/receipts less than ₹25 lakhs',
          'Mercantile basis: Mandatory for all other cases',
          'Books must be retained for 6 years from end of relevant assessment year',
          'Digital records acceptable with proper backup',
        ],
      },
    ],
  },
  {
    id: 'ind-as',
    title: 'Indian Accounting Standards (Ind AS)',
    description: 'Accounting standards converged with IFRS applicable in India',
    content: [
      'Ind AS 1: Presentation of Financial Statements',
      'Ind AS 7: Statement of Cash Flows',
      'Ind AS 8: Accounting Policies, Changes in Accounting Estimates and Errors',
      'Ind AS 10: Events after the Reporting Period',
      'Ind AS 16: Property, Plant and Equipment',
      'Ind AS 18: Revenue Recognition',
      'Ind AS 115: Revenue from Contracts with Customers',
    ],
    subsections: [
      {
        title: 'Applicability',
        points: [
          'Listed companies and their subsidiaries',
          'Unlisted companies with net worth ≥ ₹250 crores',
          'Unlisted companies with net worth ≥ ₹500 crores (voluntary)',
          'Banks, NBFCs, insurance companies as per RBI/IRDAI guidelines',
          'Phase-wise implementation completed',
        ],
      },
      {
        title: 'Key Standards',
        points: [
          'Ind AS 109: Financial Instruments',
          'Ind AS 116: Leases',
          'Ind AS 36: Impairment of Assets',
          'Ind AS 12: Income Taxes',
          'Ind AS 19: Employee Benefits',
        ],
      },
    ],
  },
  {
    id: 'msme-act',
    title: 'MSME Act, 2006',
    description: 'Micro, Small and Medium Enterprises Development Act',
    content: [
      'Section 15: Buyer to make payment to supplier within 45 days from date of acceptance.',
      'Section 16: If payment not made within 45 days, compound interest at 3 times of bank rate.',
      'Section 17: Reference to MSME Facilitation Council for dispute resolution.',
      'Udyam Registration mandatory for MSME classification.',
      'Classification based on investment and turnover.',
    ],
    subsections: [
      {
        title: 'MSME Classification',
        points: [
          'Micro: Investment up to ₹1 crore, Turnover up to ₹5 crores',
          'Small: Investment up to ₹10 crores, Turnover up to ₹50 crores',
          'Medium: Investment up to ₹50 crores, Turnover up to ₹250 crores',
          'Investment includes plant, machinery, and equipment',
          'Turnover based on previous year returns',
        ],
      },
      {
        title: 'Payment Terms',
        points: [
          'Maximum 45 days payment cycle mandatory',
          'Interest rate: 3 times of bank rate notified by RBI',
          'Written agreement can specify shorter period',
          'Delayed payments attract compound interest',
          'MSME can file complaint with Facilitation Council',
        ],
      },
    ],
  },
  {
    id: 'sebi-regulations',
    title: 'SEBI Listing Obligations and Disclosure Requirements (LODR), 2015',
    description: 'Regulations for listed companies on stock exchanges',
    content: [
      'Regulation 33: Financial results - Quarterly and annual financial results must be submitted.',
      'Regulation 27: Corporate Governance Report - Half-yearly compliance report.',
      'Regulation 24: Disclosure of financial results - Within 45 days of quarter end.',
      'Regulation 52: Obligations for debt securities.',
      'Regulation 30: Disclosure of events or information - Material events must be disclosed immediately.',
    ],
    subsections: [
      {
        title: 'Financial Reporting Timeline',
        points: [
          'Q1, Q2, Q3 Results: Within 45 days of quarter end',
          'Q4 & Annual Results: Within 60 days of financial year end',
          'Limited review by auditor for quarterly results',
          'Audit required for annual financial statements',
          'Board approval before submission to stock exchange',
        ],
      },
      {
        title: 'Audit Committee Requirements',
        points: [
          'Minimum 3 directors with independent directors forming majority',
          'All members must be financially literate',
          'At least one member with accounting/financial management expertise',
          'Review of financial statements before submission',
          'Recommendation on appointment of auditors',
        ],
      },
    ],
  },
  {
    id: 'ca-act',
    title: 'Chartered Accountants Act, 1949',
    description: 'Act regulating the profession of Chartered Accountants in India',
    content: [
      'Section 2: Establishment of Institute of Chartered Accountants of India (ICAI).',
      'Section 5: Functions of the Council - Regulation of CA profession.',
      'Section 20: Only members of ICAI can practice as Chartered Accountants.',
      'Section 21: Certificate of practice required for audit and attestation.',
      'Section 22: Professional misconduct provisions.',
    ],
    subsections: [
      {
        title: 'Professional Standards',
        points: [
          'Standards on Auditing (SA) issued by ICAI',
          'Code of Ethics for Chartered Accountants',
          'Independence requirements for auditors',
          'Continuing Professional Education (CPE) mandatory',
          'Peer review mechanism for quality control',
        ],
      },
      {
        title: 'Auditor Responsibilities',
        points: [
          'True and fair view opinion on financial statements',
          'Compliance with applicable accounting standards',
          'Detection of material misstatements and frauds',
          'Reporting to appropriate authorities when required',
          'Maintenance of audit documentation for 7 years',
        ],
      },
    ],
  },
  {
    id: 'rbi-guidelines',
    title: 'RBI Guidelines for Banks and NBFCs',
    description: 'Reserve Bank of India regulations for financial institutions',
    content: [
      'Master Direction on Financial Statements - Presentation and Disclosures',
      'Prudential Norms on Income Recognition, Asset Classification and Provisioning (IRAC)',
      'Guidelines on Capital Adequacy - Basel III norms',
      'KYC/AML Guidelines - Know Your Customer requirements',
      'Corporate Governance Guidelines for banks and NBFCs',
    ],
    subsections: [
      {
        title: 'NPA Classification',
        points: [
          'Standard Asset: No overdue or overdue less than 90 days',
          'Sub-standard Asset: Overdue for more than 90 days',
          'Doubtful Asset: Sub-standard for more than 12 months',
          'Loss Asset: Asset identified as loss by bank or auditor',
          'Provisioning requirements for each category',
        ],
      },
      {
        title: 'Reporting Requirements',
        points: [
          'Annual Financial Statements with statutory audit',
          'Quarterly financial results to RBI',
          'ALM returns - Asset Liability Management',
          'Capital adequacy reporting',
          'Fraud reporting within stipulated timelines',
        ],
      },
    ],
  },
];

export default function Home() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedLaw, setSelectedLaw] = useState<string | null>(null);
  const [expandedSections, setExpandedSections] = useState<Set<string>>(new Set());

  const filteredLaws = accountingLaws.filter(
    (law) =>
      law.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
      law.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      law.content.some((item) => item.toLowerCase().includes(searchQuery.toLowerCase()))
  );

  const toggleSection = (id: string) => {
    const newExpanded = new Set(expandedSections);
    if (newExpanded.has(id)) {
      newExpanded.delete(id);
    } else {
      newExpanded.add(id);
    }
    setExpandedSections(newExpanded);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-orange-50">
      {/* Header */}
      <header className="bg-white shadow-md border-b-4 border-orange-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Scale className="h-10 w-10 text-blue-600" />
              <div>
                <h1 className="text-3xl font-bold text-gray-900">India Accounting Laws</h1>
                <p className="text-sm text-gray-600">Comprehensive Guide for Indian Businesses</p>
              </div>
            </div>
            <Calculator className="h-12 w-12 text-orange-500" />
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Bar */}
        <div className="mb-8">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search accounting laws, sections, provisions..."
              className="w-full pl-10 pr-4 py-3 border-2 border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Statistics */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-gradient-to-br from-blue-500 to-blue-600 rounded-lg p-6 text-white shadow-lg">
            <Building2 className="h-8 w-8 mb-2" />
            <p className="text-2xl font-bold">{accountingLaws.length}</p>
            <p className="text-sm opacity-90">Major Laws</p>
          </div>
          <div className="bg-gradient-to-br from-green-500 to-green-600 rounded-lg p-6 text-white shadow-lg">
            <FileText className="h-8 w-8 mb-2" />
            <p className="text-2xl font-bold">
              {accountingLaws.reduce((acc, law) => acc + law.content.length, 0)}
            </p>
            <p className="text-sm opacity-90">Key Provisions</p>
          </div>
          <div className="bg-gradient-to-br from-orange-500 to-orange-600 rounded-lg p-6 text-white shadow-lg">
            <BookOpen className="h-8 w-8 mb-2" />
            <p className="text-2xl font-bold">
              {accountingLaws.reduce(
                (acc, law) => acc + (law.subsections?.length || 0),
                0
              )}
            </p>
            <p className="text-sm opacity-90">Detailed Sections</p>
          </div>
          <div className="bg-gradient-to-br from-purple-500 to-purple-600 rounded-lg p-6 text-white shadow-lg">
            <Scale className="h-8 w-8 mb-2" />
            <p className="text-2xl font-bold">2024</p>
            <p className="text-sm opacity-90">Updated</p>
          </div>
        </div>

        {/* Laws List */}
        <div className="space-y-4">
          {filteredLaws.map((law) => (
            <div
              key={law.id}
              className="bg-white rounded-lg shadow-md hover:shadow-lg transition-shadow border border-gray-200"
            >
              <div
                className="p-6 cursor-pointer"
                onClick={() => toggleSection(law.id)}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-2 mb-2">
                      <FileText className="h-6 w-6 text-blue-600" />
                      <h2 className="text-xl font-bold text-gray-900">{law.title}</h2>
                    </div>
                    <p className="text-gray-600 mb-4">{law.description}</p>
                  </div>
                  <button className="ml-4 text-gray-400 hover:text-gray-600">
                    {expandedSections.has(law.id) ? (
                      <ChevronDown className="h-6 w-6" />
                    ) : (
                      <ChevronRight className="h-6 w-6" />
                    )}
                  </button>
                </div>

                {expandedSections.has(law.id) && (
                  <div className="mt-4 pt-4 border-t border-gray-200">
                    <h3 className="font-semibold text-gray-900 mb-3 flex items-center">
                      <BookOpen className="h-5 w-5 mr-2 text-blue-600" />
                      Key Provisions
                    </h3>
                    <ul className="space-y-2 mb-6">
                      {law.content.map((item, index) => (
                        <li key={index} className="flex items-start">
                          <span className="inline-block w-2 h-2 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                          <span className="text-gray-700">{item}</span>
                        </li>
                      ))}
                    </ul>

                    {law.subsections && law.subsections.length > 0 && (
                      <div className="space-y-4">
                        {law.subsections.map((subsection, subIndex) => (
                          <div
                            key={subIndex}
                            className="bg-gray-50 rounded-lg p-4 border border-gray-200"
                          >
                            <h4 className="font-semibold text-gray-900 mb-3 flex items-center">
                              <ChevronRight className="h-4 w-4 mr-2 text-orange-500" />
                              {subsection.title}
                            </h4>
                            <ul className="space-y-2">
                              {subsection.points.map((point, pointIndex) => (
                                <li key={pointIndex} className="flex items-start">
                                  <span className="inline-block w-1.5 h-1.5 bg-orange-500 rounded-full mt-2 mr-3 flex-shrink-0"></span>
                                  <span className="text-gray-700 text-sm">{point}</span>
                                </li>
                              ))}
                            </ul>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                )}
              </div>
            </div>
          ))}
        </div>

        {filteredLaws.length === 0 && (
          <div className="text-center py-12">
            <Search className="h-16 w-16 text-gray-300 mx-auto mb-4" />
            <p className="text-gray-500 text-lg">No laws found matching your search.</p>
            <p className="text-gray-400 text-sm mt-2">Try different keywords or browse all laws.</p>
          </div>
        )}

        {/* Footer Info */}
        <div className="mt-12 bg-blue-50 rounded-lg p-6 border border-blue-200">
          <h3 className="font-bold text-gray-900 mb-3 flex items-center">
            <Building2 className="h-5 w-5 mr-2 text-blue-600" />
            Important Notes
          </h3>
          <ul className="space-y-2 text-sm text-gray-700">
            <li className="flex items-start">
              <span className="inline-block w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              <span>This application provides a comprehensive overview of Indian accounting laws. Always consult with a qualified Chartered Accountant for specific compliance requirements.</span>
            </li>
            <li className="flex items-start">
              <span className="inline-block w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              <span>Laws and regulations are subject to amendments. Verify with official government sources for the latest updates.</span>
            </li>
            <li className="flex items-start">
              <span className="inline-block w-1.5 h-1.5 bg-blue-600 rounded-full mt-2 mr-3 flex-shrink-0"></span>
              <span>Compliance deadlines and requirements may vary based on company size, turnover, and industry.</span>
            </li>
          </ul>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 text-white mt-16 py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p className="text-sm">
            India Accounting Laws Application © 2024 | For informational purposes only
          </p>
          <p className="text-xs text-gray-400 mt-2">
            Consult professional advisors for specific legal and accounting guidance
          </p>
        </div>
      </footer>
    </div>
  );
}
