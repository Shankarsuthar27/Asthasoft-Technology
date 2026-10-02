import React from 'react';
import { getServiceDetails } from './templates';

export interface CustomerAutoReplyProps {
  name: string;
  email: string;
  contactNumber: string;
  serviceRequired: string;
  projectDescription: string;
  requestNDA: boolean;
  ticketId?: string;
  budget?: string;
  timeline?: string;
  preferredTime?: string;
}

export const CustomerAutoReplyEmail: React.FC<CustomerAutoReplyProps> = ({
  name = 'Valued Partner',
  contactNumber = '',
  serviceRequired = 'Custom Enterprise Software',
  projectDescription = '',
  requestNDA = false,
  ticketId,
  budget,
  timeline,
  preferredTime,
}) => {
  const displayTicketId = ticketId || 'ASTHA-INQUIRY';
  const serviceInfo = getServiceDetails(serviceRequired);
  const safePhoneClean = contactNumber.replace(/[^0-9+]/g, '');

  const deliverablesText = serviceInfo.deliverables
    .map((item) => `  • ${item}`)
    .join('\n');
  const techStackText = serviceInfo.techStack.join(' · ');
  const pillarsText = serviceInfo.architecturePillars.join(' · ');

  return (
    <div
      style={{
        margin: 0,
        padding: '24px 20px',
        backgroundColor: '#ffffff',
        fontFamily:
          '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
        fontSize: '14px',
        lineHeight: 1.6,
        color: '#111827',
      }}
    >
      <div
        style={{
          fontFamily:
            '-apple-system, BlinkMacSystemFont, "Segoe UI", Roboto, Helvetica, Arial, sans-serif',
          fontSize: '14px',
          lineHeight: 1.6,
          color: '#111827',
          whiteSpace: 'pre-wrap',
          wordBreak: 'break-word',
        }}
      >
        <strong>ASTHASOFT TECHNOLOGIES | SCOPING CONFIRMATION</strong>{'\n'}
        Enterprise Software &amp; Cloud Engineering{'\n\n'}
        <strong>Ticket ID :</strong> #{displayTicketId}{'\n'}
        <strong>Status    :</strong> Received · Solution Architect Assigned{'\n\n'}
        <strong>Dear {name},</strong>{'\n\n'}
        Thank you for contacting AsthaSoft Technologies. We have received your project details regarding {serviceInfo.title}.{'\n\n'}
        <strong>RESPONSE COMMITMENT:</strong>{'\n'}
        A Senior Solution Architect is currently reviewing your project requirements and will connect with you within 24 hours with technical insights and recommended architecture.{'\n\n'}
        <strong>SERVICE SPECIFICATIONS &amp; ENGINEERING CAPABILITIES</strong>{'\n'}
        <strong>Service:</strong> {serviceInfo.title}{'\n'}
        "{serviceInfo.headline}"{'\n\n'}
        <strong>OVERVIEW:</strong>{'\n'}
        {serviceInfo.overview}{'\n\n'}
        <strong>KEY DELIVERABLES &amp; ENGINEERING SCOPE:</strong>{'\n'}
        {deliverablesText}{'\n\n'}
        <strong>TECHNOLOGY &amp; TIMELINE:</strong>{'\n'}
        {'  • '}<strong>Tech Stack  :</strong> {techStackText}{'\n'}
        {'  • '}<strong>Timeline    :</strong> {serviceInfo.timeline}{'\n'}
        {'  • '}<strong>Methodology :</strong> Agile 2-Week Sprints · Continuous Staging Deployments · Daily Standup Visibility{'\n'}
        {'  • '}<strong>Guarantees  :</strong> {pillarsText}{'\n\n'}
        <strong>CONFIDENTIALITY &amp; NDA:</strong>{'\n'}
        {requestNDA ? (
          <>
            {'  • '}<strong>Formal NDA Status:</strong> Requested &amp; Logged{'\n'}
            {'    '}Prior to scheduling technical architecture reviews or sharing technical schemas, our legal team will provide a countersigned Mutual NDA to safeguard your proprietary intellectual property.
          </>
        ) : (
          <>
            {'  • '}<strong>Bilateral Confidentiality:</strong>{'\n'}
            {'    '}All project specifications and ideas shared with AsthaSoft are treated with strict professional confidentiality under our standard bilateral policy.
          </>
        )}{'\n\n'}
        <strong>SUMMARY OF SUBMITTED SCOPE</strong>{'\n'}
        {'  • '}<strong>Service Requested :</strong> {serviceRequired}{'\n'}
        {'  • '}<strong>Contact Number    :</strong> <a href={`tel:${safePhoneClean}`} style={{ color: '#2563eb', textDecoration: 'underline' }}>{contactNumber || 'Not provided'}</a>{'\n'}
        {budget ? <>  • <strong>Estimated Budget  :</strong> {budget}{'\n'}</> : null}
        {timeline ? <>  • <strong>Delivery Target   :</strong> {timeline}{'\n'}</> : null}
        {preferredTime ? <>  • <strong>Preferred Time    :</strong> {preferredTime}{'\n'}</> : null}
        {'  • '}<strong>Project Brief     :</strong>{'\n'}
        {'    '}{projectDescription || 'No description provided'}{'\n\n'}
        <strong>WHAT HAPPENS NEXT:</strong>{'\n'}
        {'  1. '}<strong>Scope Review    :</strong> A dedicated Solution Architect reviews your specifications within 24 hours.{'\n'}
        {'  2. '}<strong>Discovery Call  :</strong> We align on technical architecture, sprint breakdown, and security requirements.{'\n'}
        {'  3. '}<strong>Formal Proposal :</strong> You receive an architecture document, sprint plan, and transparent milestone quote.{'\n\n'}
        Have existing architecture diagrams, wireframes, or RFP documents to share?{'\n'}
        Simply reply directly to this email and our technical team will review them ahead of our call.{'\n\n'}
        <strong>Strategic Consulting &amp; Engineering Team</strong>{'\n'}
        AsthaSoft Technologies · Enterprise Solutions{'\n'}
        <strong>Email :</strong> <a href="mailto:sales@asthasoftindia.com" style={{ color: '#2563eb', textDecoration: 'underline' }}>sales@asthasoftindia.com</a>{'\n'}
        <strong>Web   :</strong> <a href="https://asthasoftindia.com" style={{ color: '#2563eb', textDecoration: 'underline' }}>https://asthasoftindia.com</a>{'\n\n'}
        © {new Date().getFullYear()} AsthaSoft Technologies. All rights reserved.{'\n'}
        ISO-Aligned Architecture · Strict NDA Security · Guaranteed 100% IP Transfer
      </div>
    </div>
  );
};

export default CustomerAutoReplyEmail;
