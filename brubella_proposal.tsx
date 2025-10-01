import React, { useState } from 'react';
import { Download, ChevronDown, ChevronUp, Target, TrendingUp, Users, DollarSign, Calendar, CheckCircle } from 'lucide-react';

const BrubellaProposal = () => {
  const [expandedSections, setExpandedSections] = useState({
    executive: true,
    audience: false,
    strategy: false,
    tactics: false,
    kpis: false,
    timeline: false,
    investment: false
  });

  const toggleSection = (section) => {
    setExpandedSections(prev => ({
      ...prev,
      [section]: !prev[section]
    }));
  };

  const Section = ({ id, title, icon: Icon, children }) => (
    <div className="mb-6 bg-white rounded-lg shadow-md overflow-hidden border border-gray-200">
      <button
        onClick={() => toggleSection(id)}
        className="w-full px-6 py-4 flex items-center justify-between hover:bg-gray-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <Icon className="text-green-600" size={24} />
          <h2 className="text-xl font-bold text-gray-800">{title}</h2>
        </div>
        {expandedSections[id] ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
      </button>
      {expandedSections[id] && (
        <div className="px-6 py-4 border-t border-gray-200">
          {children}
        </div>
      )}
    </div>
  );

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-blue-50 p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg shadow-xl p-8 mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-4xl font-bold mb-2">Marketing Growth Strategy</h1>
              <p className="text-xl text-green-100">Brubella Inc. - Premium Produce Wholesale</p>
            </div>
            <div className="text-right">
              <p className="text-green-100 text-sm">Prepared by</p>
              <p className="font-semibold">James Robinson</p>
              <p className="text-green-100 text-sm">September 30, 2025</p>
            </div>
          </div>
        </div>

        {/* Executive Summary */}
        <Section id="executive" title="Executive Summary" icon={Target}>
          <div className="space-y-4">
            <div className="bg-green-50 border-l-4 border-green-600 p-4 rounded">
              <p className="font-semibold text-green-900 mb-2">Bottom Line:</p>
              <p className="text-gray-700">
                With a <strong>$1,000 monthly budget</strong>, Brubella can generate <strong>15-25 high-quality leads per month</strong> through strategic LinkedIn advertising, content marketing, and relationship-based tactics.
              </p>
            </div>
            
            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Conservative Projection</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• 90 leads over 6 months</li>
                  <li>• 9 new customers (10% conversion)</li>
                  <li>• $13,500/month new revenue</li>
                  <li className="font-bold text-green-600">• ROI: 13.5:1</li>
                </ul>
              </div>
              
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <h3 className="font-semibold text-gray-800 mb-2">Optimistic Projection</h3>
                <ul className="text-sm text-gray-600 space-y-1">
                  <li>• 150 leads over 6 months</li>
                  <li>• 22 new customers (15% conversion)</li>
                  <li>• $33,000/month new revenue</li>
                  <li className="font-bold text-green-600">• ROI: 33:1</li>
                </ul>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">Brubella's Competitive Advantages</h3>
              <div className="grid md:grid-cols-2 gap-2 text-sm text-gray-700">
                <div className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-green-600 mt-1 flex-shrink-0" />
                  <span>Boutique service at scale</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-green-600 mt-1 flex-shrink-0" />
                  <span>Specialty sourcing expertise</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-green-600 mt-1 flex-shrink-0" />
                  <span>Quality obsession & inspection</span>
                </div>
                <div className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-green-600 mt-1 flex-shrink-0" />
                  <span>Agile response to chef needs</span>
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Target Audience */}
        <Section id="audience" title="Target Market Analysis" icon={Users}>
          <div className="space-y-4">
            <div className="bg-gray-50 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-3">Primary Audiences</h3>
              
              <div className="space-y-3">
                <div className="bg-white p-3 rounded border border-gray-200">
                  <h4 className="font-semibold text-green-700 mb-1">1. Executive Chefs & Head Chefs</h4>
                  <p className="text-sm text-gray-600 mb-2">High-end restaurants, boutique hotels</p>
                  <div className="text-sm">
                    <span className="font-medium text-gray-700">Value:</span> Quality consistency, specialty items, reliable delivery<br/>
                    <span className="font-medium text-gray-700">Pain Points:</span> Supply disruptions, quality issues, limited specialty access
                  </div>
                </div>

                <div className="bg-white p-3 rounded border border-gray-200">
                  <h4 className="font-semibold text-green-700 mb-1">2. Restaurant Owners/Operators</h4>
                  <p className="text-sm text-gray-600 mb-2">Independent fine dining establishments</p>
                  <div className="text-sm">
                    <span className="font-medium text-gray-700">Value:</span> Fair pricing, relationship service, flexibility<br/>
                    <span className="font-medium text-gray-700">Pain Points:</span> Cost management, vendor reliability, supplier consolidation
                  </div>
                </div>

                <div className="bg-white p-3 rounded border border-gray-200">
                  <h4 className="font-semibold text-green-700 mb-1">3. Food Service Directors</h4>
                  <p className="text-sm text-gray-600 mb-2">Hotels, catering companies, corporate dining</p>
                  <div className="text-sm">
                    <span className="font-medium text-gray-700">Value:</span> Volume capacity, compliance, consistent quality<br/>
                    <span className="font-medium text-gray-700">Pain Points:</span> Large order management, seasonal availability
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-2">Market Gap Opportunity</h3>
              <p className="text-gray-700 text-sm">
                Mid-sized upscale restaurants seeking <strong>white-glove service without enterprise pricing</strong>. Competitors are either too small/limited or too large/impersonal.
              </p>
            </div>
          </div>
        </Section>

        {/* Marketing Strategy */}
        <Section id="strategy" title="Marketing Strategy & Budget" icon={DollarSign}>
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-green-100 to-blue-100 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-800 mb-3">Monthly Budget Allocation: $1,000</h3>
              <div className="space-y-2">
                <div className="flex items-center justify-between bg-white p-3 rounded">
                  <span className="font-medium text-gray-700">LinkedIn Ads</span>
                  <div className="text-right">
                    <span className="font-bold text-green-600">$550</span>
                    <span className="text-gray-500 text-sm ml-2">(55%)</span>
                  </div>
                </div>
                <div className="flex items-center justify-between bg-white p-3 rounded">
                  <span className="font-medium text-gray-700">Local Events & Networking</span>
                  <div className="text-right">
                    <span className="font-bold text-green-600">$200</span>
                    <span className="text-gray-500 text-sm ml-2">(20%)</span>
                  </div>
                </div>
                <div className="flex items-center justify-between bg-white p-3 rounded">
                  <span className="font-medium text-gray-700">Photography & Creative</span>
                  <div className="text-right">
                    <span className="font-bold text-green-600">$150</span>
                    <span className="text-gray-500 text-sm ml-2">(15%)</span>
                  </div>
                </div>
                <div className="flex items-center justify-between bg-white p-3 rounded">
                  <span className="font-medium text-gray-700">Testing & Optimization</span>
                  <div className="text-right">
                    <span className="font-bold text-green-600">$100</span>
                    <span className="text-gray-500 text-sm ml-2">(10%)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-gray-800 mb-3">Why LinkedIn for B2B?</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-green-600 mt-1 flex-shrink-0" />
                  <span>Direct access to chefs, restaurant owners, and F&B directors</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-green-600 mt-1 flex-shrink-0" />
                  <span>Precision targeting by job title, industry, company size</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-green-600 mt-1 flex-shrink-0" />
                  <span>Expected: 40-100 clicks/month = 8-20 qualified leads</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle size={16} className="text-green-600 mt-1 flex-shrink-0" />
                  <span>Cost: $5-10 CPC (premium but highest quality for B2B)</span>
                </li>
              </ul>
            </div>
          </div>
        </Section>

        {/* Tactics */}
        <Section id="tactics" title="Key Marketing Tactics" icon={TrendingUp}>
          <div className="space-y-4">
            <div className="bg-white border-l-4 border-green-600 p-4">
              <h3 className="font-semibold text-gray-800 mb-2">1. Lead Magnets (Content Marketing)</h3>
              <p className="text-sm text-gray-600 mb-3">Give value first, build trust, capture leads</p>
              <ul className="space-y-2 text-sm text-gray-700">
                <li className="flex items-start gap-2">
                  <span className="font-medium text-green-600">•</span>
                  <span><strong>"Quality Control Checklist"</strong> - Professional guide for inspecting produce deliveries</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-medium text-green-600">•</span>
                  <span><strong>"50 Hard-to-Find Items"</strong> - Specialty produce sourcing guide (micro-greens, exotics, heirlooms)</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="font-medium text-green-600">•</span>
                  <span><strong>"Reduce Waste by 30%"</strong> - Cost-saving strategies for kitchen operations</span>
                </li>
              </ul>
            </div>

            <div className="bg-white border-l-4 border-blue-600 p-4">
              <h3 className="font-semibold text-gray-800 mb-2">2. Chef Sampling Program</h3>
              <p className="text-sm text-gray-700">
                Monthly "Chef's Table" events inviting 10-15 local chefs to feature seasonal items, specialty products, and cooking demos.
              </p>
              <p className="text-sm text-green-700 font-medium mt-2">Expected conversion: 20-30% try first order</p>
            </div>

            <div className="bg-white border-l-4 border-purple-600 p-4">
              <h3 className="font-semibold text-gray-800 mb-2">3. Content & SEO</h3>
              <div className="space-y-2 text-sm text-gray-700">
                <p><strong>Blog "Fresh from Brubella":</strong> 2 posts/month on seasonal guides, chef interviews, sourcing stories</p>
                <p><strong>Case Studies:</strong> 3-5 client success stories highlighting specialty sourcing wins</p>
                <p><strong>Social Media:</strong> 3-4 posts/week across LinkedIn, Instagram, Facebook (organic)</p>
                <p><strong>Google Business:</strong> Complete optimization for local "near me" searches</p>
              </div>
            </div>

            <div className="bg-white border-l-4 border-orange-600 p-4">
              <h3 className="font-semibold text-gray-800 mb-2">4. Strategic Partnerships</h3>
              <ul className="space-y-1 text-sm text-gray-700">
                <li>• Local farm partnerships - Co-market "Farm to Table"</li>
                <li>• NJ Restaurant & Hospitality Association membership</li>
                <li>• Culinary school supplier relationships</li>
                <li>• Cross-promotion with complementary vendors (seafood, meat)</li>
              </ul>
            </div>

            <div className="bg-white border-l-4 border-red-600 p-4">
              <h3 className="font-semibold text-gray-800 mb-2">5. Account-Based Marketing (ABM)</h3>
              <p className="text-sm text-gray-700">
                Identify 20-30 "dream accounts" (top restaurants) with personalized outreach: LinkedIn, email, direct mail with samples, phone, and in-person visits.
              </p>
            </div>
          </div>
        </Section>

        {/* KPIs */}
        <Section id="kpis" title="Key Performance Indicators" icon={Target}>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="bg-green-50 p-4 rounded-lg">
              <h3 className="font-semibold text-green-900 mb-3">Lead Generation Metrics</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• LinkedIn ad CTR: <strong>&gt;1%</strong></li>
                <li>• Cost per lead: <strong>&lt;$50</strong></li>
                <li>• Monthly qualified leads: <strong>15-25</strong></li>
                <li>• Lead magnet downloads</li>
              </ul>
            </div>

            <div className="bg-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-blue-900 mb-3">Sales Metrics</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Lead-to-customer conversion: <strong>10-20%</strong></li>
                <li>• Average order value tracking</li>
                <li>• Customer acquisition cost: <strong>&lt;3 months LTV</strong></li>
                <li>• Sales cycle length optimization</li>
              </ul>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg">
              <h3 className="font-semibold text-purple-900 mb-3">Content Metrics</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Website traffic (LinkedIn sources)</li>
                <li>• Email open rate: <strong>&gt;25%</strong></li>
                <li>• Email click rate: <strong>&gt;3%</strong></li>
                <li>• Social media engagement</li>
              </ul>
            </div>

            <div className="bg-orange-50 p-4 rounded-lg">
              <h3 className="font-semibold text-orange-900 mb-3">Retention Metrics</h3>
              <ul className="space-y-2 text-sm text-gray-700">
                <li>• Customer churn rate</li>
                <li>• Repeat purchase rate</li>
                <li>• Net Promoter Score (NPS)</li>
                <li>• Customer Lifetime Value</li>
              </ul>
            </div>
          </div>
        </Section>

        {/* Timeline */}
        <Section id="timeline" title="Implementation Timeline" icon={Calendar}>
          <div className="space-y-3">
            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-green-700 mb-2">Months 1-2: Setup & Testing</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Launch LinkedIn campaigns (2 ad variations)</li>
                <li>• Create first lead magnet</li>
                <li>• Set up email sequences & CRM</li>
                <li>• Establish baseline metrics</li>
              </ul>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-blue-700 mb-2">Month 3: Initial Optimization</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Analyze best-performing LinkedIn ads</li>
                <li>• Refine target audience based on engagement</li>
                <li>• A/B test lead magnet topics</li>
                <li>• Adjust email timing and content</li>
              </ul>
            </div>

            <div className="bg-white border border-gray-200 rounded-lg p-4">
              <h3 className="font-semibold text-purple-700 mb-2">Months 4-6: Scale What Works</h3>
              <ul className="text-sm text-gray-700 space-y-1">
                <li>• Increase budget on best-performing channels</li>
                <li>• Cut/reduce underperforming tactics</li>
                <li>• Add new lead magnets based on feedback</li>
                <li>• Expand to secondary audience segments</li>
              </ul>
            </div>

            <div className="bg-gradient-to-r from-green-50 to-blue-50 p-4 rounded-lg">
              <h3 className="font-semibold text-gray-800 mb-2">Continuous Improvement</h3>
              <div className="grid md:grid-cols-3 gap-3 text-sm text-gray-700">
                <div>
                  <span className="font-medium">Weekly:</span> Ad performance review, bid adjustments
                </div>
                <div>
                  <span className="font-medium">Bi-weekly:</span> Content planning, outreach
                </div>
                <div>
                  <span className="font-medium">Monthly:</span> Full metrics review, team meeting
                </div>
              </div>
            </div>
          </div>
        </Section>

        {/* Investment & ROI */}
        <Section id="investment" title="Investment & Expected Returns" icon={DollarSign}>
          <div className="space-y-4">
            <div className="bg-gradient-to-r from-green-600 to-green-700 text-white p-6 rounded-lg">
              <h3 className="text-xl font-bold mb-4">Total 6-Month Investment</h3>
              <div className="grid md:grid-cols-2 gap-4">
                <div>
                  <p className="text-green-100 text-sm mb-1">Marketing Budget</p>
                  <p className="text-3xl font-bold">$6,000</p>
                  <p className="text-green-100 text-sm">($1,000/month × 6)</p>
                </div>
                <div>
                  <p className="text-green-100 text-sm mb-1">Expected New Monthly Revenue</p>
                  <p className="text-3xl font-bold">$13,500 - $33,000</p>
                  <p className="text-green-100 text-sm">Conservative to Optimistic</p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div className="bg-white border-2 border-green-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-800 mb-3">Conservative Scenario</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Leads Generated:</span>
                    <span className="font-semibold">90</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">New Customers:</span>
                    <span className="font-semibold">9</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monthly Revenue:</span>
                    <span className="font-semibold">$13,500</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gray-200">
                    <span className="text-gray-800 font-medium">ROI:</span>
                    <span className="font-bold text-green-600 text-lg">13.5:1</span>
                  </div>
                </div>
              </div>

              <div className="bg-white border-2 border-blue-200 rounded-lg p-4">
                <h4 className="font-semibold text-gray-800 mb-3">Optimistic Scenario</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Leads Generated:</span>
                    <span className="font-semibold">150</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">New Customers:</span>
                    <span className="font-semibold">22</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Monthly Revenue:</span>
                    <span className="font-semibold">$33,000</span>
                  </div>
                  <div className="flex justify-between pt-2 border-t border-gray-200">
                    <span className="text-gray-800 font-medium">ROI:</span>
                    <span className="font-bold text-blue-600 text-lg">33:1</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="bg-yellow-50 border-l-4 border-yellow-500 p-4">
              <p className="text-sm text-gray-700">
                <strong>Plus:</strong> Retained existing customers, increased order frequency from current clients, and organic referrals from satisfied customers amplify these returns.
              </p>
            </div>
          </div>
        </Section>

        {/* Success Factors */}
        <div className="bg-white rounded-lg shadow-md p-6 mb-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-4">Success Factors</h2>
          <div className="grid md:grid-cols-2 gap-4">
            <div className="flex items-start gap-3">
              <CheckCircle className="text-green-600 mt-1 flex-shrink-0" size={20} />
              <div>
                <h3 className="font-semibold text-gray-800">Consistency</h3>
                <p className="text-sm text-gray-600">Marketing compounds over time - commit to the full 6 months</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="text-green-600 mt-1 flex-shrink-0" size={20} />
              <div>
                <h3 className="font-semibold text-gray-800">Measurement</h3>
                <p className="text-sm text-gray-600">Track everything, optimize constantly based on data</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="text-green-600 mt-1 flex-shrink-0" size={20} />
              <div>
                <h3 className="font-semibold text-gray-800">Relationship Focus</h3>
                <p className="text-sm text-gray-600">B2B food service is personal - invest in connections</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="text-green-600 mt-1 flex-shrink-0" size={20} />
              <div>
                <h3 className="font-semibold text-gray-800">Quality Storytelling</h3>
                <p className="text-sm text-gray-600">Brubella's differentiator must be visible in all marketing</p>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <CheckCircle className="text-green-600 mt-1 flex-shrink-0" size={20} />
              <div>
                <h3 className="font-semibold text-gray-800">Agility</h3>
                <p className="text-sm text-gray-600">Pivot quickly based on data and market feedback</p>
              </div>
            </div>
          </div>
        </div>

        {/* Next Steps */}
        <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg shadow-xl p-8">
          <h2 className="text-2xl font-bold mb-4">Next Steps</h2>
          <ol className="space-y-2 mb-6">
            <li className="flex items-start gap-2">
              <span className="font-bold">1.</span>
              <span>Review this proposal and align on priorities</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold">2.</span>
              <span>Approve budget and timeline</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold">3.</span>
              <span>Launch Week 1 action items (LinkedIn setup, CRM, first lead magnet)</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="font-bold">4.</span>
              <span>Schedule bi-weekly progress reviews</span>
            </li>
          </ol>
          
          <div className="bg-white/10 backdrop-blur rounded-lg p-4">
            <p className="text-sm">
              This proposal balances proven B2B marketing strategies with relationship-driven tactics specifically designed for the premium produce wholesale market. Every dollar is allocated strategically to generate maximum ROI while building long-term brand equity.
            </p>
          </div>
        </div>

        {/* Footer */}
        <div className="mt-8 text-center text-gray-600 text-sm">
          <p>Prepared for <strong>Brubella Inc.</strong> | Freehold, NJ</p>
          <p>By <strong>James Robinson</strong> | September 30, 2025</p>
        </div>
      </div>
    </div>
  );
};

export default BrubellaProposal;