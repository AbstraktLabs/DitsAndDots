export const LEGAL_PAGE_SLUGS = [
  'privacy-policy',
  'terms-and-conditions',
  'accessibility-notice',
] as const;

export type LegalPageSlug = (typeof LEGAL_PAGE_SLUGS)[number];

export interface LegalPageData {
  slug: LegalPageSlug;
  title: string;
  subtitle?: string | null;
  content?: string | null;
  effectiveDate?: string | null;
  metaTitle?: string | null;
  metaDescription?: string | null;
  updatedAt?: string | null;
}

export const LEGAL_NAV_LINKS: { slug: LegalPageSlug; label: string; href: string }[] = [
  { slug: 'privacy-policy', label: 'Privacy Policy', href: '/privacy-policy' },
  { slug: 'terms-and-conditions', label: 'Terms & Conditions', href: '/terms-and-conditions' },
  { slug: 'accessibility-notice', label: 'Accessibility Notice', href: '/accessibility-notice' },
];

export const DEFAULT_LEGAL_PAGES: Record<LegalPageSlug, LegalPageData> = {
  'privacy-policy': {
    slug: 'privacy-policy',
    title: 'Privacy Policy',
    subtitle:
      'How Texas Primary & Pediatric Care collects, uses, secures, and protects your personal and SMS communication information.',
    effectiveDate: '2025-01-01',
    metaTitle: 'Privacy Policy | Texas Primary & Pediatric Care',
    metaDescription:
      'Read the Privacy Statement, SMS Privacy Policy, and SMS Terms and Conditions for Texas Primary & Pediatric Care.',
    content: JSON.stringify({
      blocks: [
        { type: 'header', data: { text: 'Privacy Statement', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: "We are committed to protecting your privacy and providing a safe online experience. This Privacy Statement applies to our Practice's website and governs our data collection and usage practices. By using this website, you consent to the data practices described in this Privacy Statement.",
          },
        },
        { type: 'header', data: { text: 'Collection of Your Personal Information', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: 'This Practice collects personally identifiable information provided by you, such as your e-mail address, name, home or work address or telephone number. This Practice also collects anonymous demographic information, which is not unique to you, such as your ZIP code, age, gender, preferences, interests and favorites.',
          },
        },
        {
          type: 'paragraph',
          data: {
            text: 'There is also information about your computer hardware and software that is automatically collected by this website. This information can include: your IP address, browser type, domain names, access times and referring website addresses. This information is used for the operation of the service, to maintain quality of the service, and to provide general statistics regarding use of this website.',
          },
        },
        {
          type: 'paragraph',
          data: {
            text: 'Please keep in mind that if you directly disclose personally identifiable information or personally sensitive data through public message boards, this information may be collected and used by others. This Practice encourages you to review the privacy statements of websites you choose to link to from the website so that you can understand how those websites collect, use and share your information. This Practice is not responsible for the privacy statements or other content on any other websites.',
          },
        },
        { type: 'header', data: { text: 'Use of Your Personal Information', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: 'This Practice collects and uses your personal information to operate the website and deliver the services you have requested. This Practice also uses your personally identifiable information to inform you of other products or services available from this Practice and its affiliates. This Practice may also contact you via surveys to conduct research about your opinion of current services or of potential new services that may be offered.',
          },
        },
        {
          type: 'paragraph',
          data: {
            text: 'This Practice does not sell, rent or lease its customer lists to third parties. This Practice may share data with trusted partners to help us perform statistical analysis, send you email or postal mail, provide customer support, or arrange for deliveries. All such third parties are prohibited from using your personal information except to provide these services and they are required to maintain the confidentiality of your information.',
          },
        },
        {
          type: 'paragraph',
          data: {
            text: 'This Practice does not use or disclose sensitive personal information, such as race, religion, or political affiliations, without your explicit consent. This Practice will disclose your personal information, without notice, only if required to do so by law.',
          },
        },
        { type: 'header', data: { text: 'Use of Cookies', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: 'The website uses "cookies" to help this Practice personalize your online experience. A cookie is a text file that is placed on your hard disk by a webpage server. Cookies cannot be used to run programs or deliver viruses to your computer. Cookies are uniquely assigned to you, and can only be read by a web server in the domain that issued the cookie to you.',
          },
        },
        { type: 'header', data: { text: 'Security of Your Personal Information', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: 'This Practice secures your personal information from unauthorized access, use or disclosure. This Practice secures the personally identifiable information you provide on computer servers in a controlled, secure environment, protected from unauthorized access, use or disclosure. When personal information (such as a credit card number) is transmitted to other websites, it is protected through the use of encryption, such as the Secure Socket Layer (SSL) protocol.',
          },
        },
        { type: 'header', data: { text: 'Changes to This Statement', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: 'This Practice will occasionally update this Privacy Statement to reflect company and customer feedback. We encourage you to periodically review this Privacy Statement to be informed of how this Practice is protecting your information.',
          },
        },
        { type: 'header', data: { text: 'SMS Registration', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: 'No mobile information will be shared with third parties/affiliates for marketing/promotional purposes; all the above categories exclude text messaging originator opt-in data and consent; this information will not be shared with any third parties.',
          },
        },
        {
          type: 'paragraph',
          data: {
            text: 'Reference: <a href="https://businesssupport.vonage.com/articles/answer/10DLC-SMS-Registration--FAQs" target="_blank" rel="noopener noreferrer">10DLC SMS Registration FAQs</a>',
          },
        },
        { type: 'header', data: { text: 'SMS Privacy Policy', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: 'Your opt-in mobile phone number will not be shared with third parties/affiliates for marketing/promotional purposes and your personal information will not be shared or sold to third parties for marketing purposes.',
          },
        },
        { type: 'header', data: { text: 'SMS Terms and Conditions', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: 'Texas Primary and Pediatric Care PLLC and Prime Endocrinology and Diabetes send appointment reminders, and status of services requested/delivered. Message frequency varies. Message and data rates may apply. Reply STOP to cancel. Text HELP to 469-442-3344 for help. Carriers are not liable for delayed or undelivered messages.',
          },
        },
        { type: 'header', data: { text: 'Contact Information', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: 'Please contact us by phone at <a href="tel:4694420202">469-442-0202</a> or by mail at 7429 Las Colinas Blvd, Ste 101, Irving, TX 75063.',
          },
        },
      ],
    }),
  },

  'terms-and-conditions': {
    slug: 'terms-and-conditions',
    title: 'Terms & Conditions',
    subtitle:
      'Terms, conditions, and notices governing your access to and use of the Texas Primary & Pediatric Care website.',
    effectiveDate: '2025-01-01',
    metaTitle: 'Terms & Conditions | Texas Primary & Pediatric Care',
    metaDescription:
      'Review the Terms & Conditions, acceptable use guidelines, liability disclaimer, and legal notices for Texas Primary & Pediatric Care.',
    content: JSON.stringify({
      blocks: [
        {
          type: 'paragraph',
          data: {
            text: 'Texas Primary & Pediatric Care (“we,” “us,” or “our”) provides this website (“Site”) to you conditioned on your acceptance without modification of the terms, conditions, and notices contained herein. Your use of this Site constitutes your agreement to all such terms, conditions, and notices.',
          },
        },
        { type: 'header', data: { text: 'Modification of These Terms of Use', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: 'We reserve the right to change the terms, conditions, and notices under which this Site is offered, including but not limited to the charges associated with the use of this Site.',
          },
        },
        { type: 'header', data: { text: 'Links to Third Party Sites', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: 'This Site may contain links to other websites ("Linked Sites"). The Linked Sites are not under our control and we are not responsible for the contents of any Linked Site, including without limitation any link contained in a Linked Site, or any changes or updates to a Linked Site. We are not responsible for webcasting or any other form of transmission received from any Linked Site. We are providing these links to you only as a convenience, and the inclusion of any link does not imply endorsement by us of the site or any association with its operators.',
          },
        },
        { type: 'header', data: { text: 'No Unlawful or Prohibited Use', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: "As a condition of your use of this Site, you warrant to us that you will not use this Site for any purpose that is unlawful or prohibited by these terms, conditions, and notices. You may not use this Site in any manner which could damage, disable, overburden, or impair this Site or interfere with any other party's use and enjoyment of this Site. You may not obtain or attempt to obtain any materials or information through any means not intentionally made available or provided for through this Site.",
          },
        },
        { type: 'header', data: { text: 'Content You Submit', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: 'When using this Site, you may have the opportunity to submit reviews or feedback regarding your experiences with us, and to participate in bulletin boards, chat areas, news groups, forums, communities, personal web pages, calendars, and/or other message or communication features designed to enable you to communicate with the public at large or with a group (collectively, "Communication Services"). You agree to use the Communication Services only to post, send, and receive messages and material that are proper and related to the particular Communication Service.',
          },
        },
        {
          type: 'paragraph',
          data: {
            text: 'By way of example, and not as a limitation, you agree that when using a Communication Service, you will not post content that contains:',
          },
        },
        {
          type: 'list',
          data: {
            style: 'unordered',
            items: [
              'Personal and confidential information, including phone numbers, addresses, and health information;',
              'Vulgar content, including offensive, derogatory, obscene, profane, or inflammatory language or content;',
              'Threats or personal attacks on others;',
              'Discriminatory content or hate speech, including content that advocates against groups of people based on their race, ethnic origin, religion, disability, gender, gender identity, sexual orientation, age, or veteran status;',
              'Misrepresentations, including content submitted fraudulently on behalf of others or that misrepresents your identity or connection with us or our practice;',
              'Non-applicable content, including posts that are not specific to us or our practice;',
              'Advertising or solicitations;',
              'Illegal content; or',
              'References to or information about ongoing legal matters or proceedings.',
            ],
          },
        },
        {
          type: 'paragraph',
          data: {
            text: 'You further agree that you will not:',
          },
        },
        {
          type: 'list',
          data: {
            style: 'unordered',
            items: [
              'Upload files that contain software or other material protected by intellectual property laws (or by rights of privacy of publicity) unless you own or control the rights thereto or have received all necessary consents.',
              "Upload files that contain viruses, corrupted files, or any other similar software or programs that may damage the operation of another's computer.",
              'Conduct or forward surveys, contests, pyramid schemes or chain letters.',
              'Download any file posted by another user of a Communication Service that you know, or reasonably should know, cannot be legally distributed in such manner.',
              'Falsify or delete any legal or other proper notices or proprietary designations or labels of the origin or source of software or other material contained in a file that is uploaded.',
              'Restrict or inhibit any other user from using and enjoying the Communication Services.',
              'Violate any code of conduct or other guidelines which may be applicable for any particular Communication Service.',
              'Harvest or otherwise collect information about others, including e-mail addresses, without their consent.',
            ],
          },
        },
        {
          type: 'paragraph',
          data: {
            text: 'We have no obligation to monitor the Communication Services. However, we reserve the right to review materials posted to a Communication Service and to remove any content that does not comply with these terms or any publicly posted content that includes personal and confidential information. We reserve the right to terminate your access to any or all of the Communication Services at any time without notice for any reason whatsoever. Content uploaded to a Communication Service may be subject to posted limitations on usage, reproduction, and/or dissemination. You are responsible for adhering to such limitations if you download the content. If you would like to remove your own review from this Site, please contact us.',
          },
        },
        { type: 'header', data: { text: 'Liability Disclaimer', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: 'THE INFORMATION, SOFTWARE, PRODUCTS, AND SERVICES INCLUDED IN OR AVAILABLE THROUGH THIS SITE MAY INCLUDE INACCURACIES OR TYPOGRAPHICAL ERRORS. CHANGES ARE PERIODICALLY ADDED TO THE INFORMATION HEREIN. WE AND/OR OUR SUPPLIERS MAY MAKE IMPROVEMENTS AND/OR CHANGES IN THIS SITE AT ANY TIME. ADVICE RECEIVED VIA THIS SITE SHOULD NOT BE RELIED UPON FOR PERSONAL, MEDICAL, LEGAL OR FINANCIAL DECISIONS AND YOU SHOULD CONSULT AN APPROPRIATE PROFESSIONAL FOR SPECIFIC ADVICE TAILORED TO YOUR SITUATION. WE AND/OR OUR SUPPLIERS MAKE NO REPRESENTATIONS ABOUT THE SUITABILITY, RELIABILITY, AVAILABILITY, TIMELINESS, AND ACCURACY OF THE INFORMATION, SOFTWARE, PRODUCTS, SERVICES AND RELATED GRAPHICS CONTAINED ON THIS SITE FOR ANY PURPOSE. TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, ALL SUCH INFORMATION, SOFTWARE, PRODUCTS, SERVICES AND RELATED GRAPHICS ARE PROVIDED "AS IS" WITHOUT WARRANTY OR CONDITION OF ANY KIND. WE AND/OR OUR SUPPLIERS HEREBY DISCLAIM ALL WARRANTIES AND CONDITIONS WITH REGARD TO THIS INFORMATION, SOFTWARE, PRODUCTS, SERVICES AND RELATED GRAPHICS, INCLUDING ALL IMPLIED WARRANTIES OR CONDITIONS OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE, TITLE AND NON-INFRINGEMENT.',
          },
        },
        {
          type: 'paragraph',
          data: {
            text: 'TO THE MAXIMUM EXTENT PERMITTED BY APPLICABLE LAW, IN NO EVENT SHALL WE AND/OR OUR SUPPLIERS BE LIABLE FOR ANY DIRECT, INDIRECT, PUNITIVE, INCIDENTAL, SPECIAL, CONSEQUENTIAL DAMAGES OR ANY DAMAGES WHATSOEVER INCLUDING, WITHOUT LIMITATION, DAMAGES FOR LOSS OF USE, DATA OR PROFITS, ARISING OUT OF OR IN ANY WAY CONNECTED WITH THE USE OR PERFORMANCE OF THIS SITE, WITH THE DELAY OR INABILITY TO USE THIS SITE OR RELATED SERVICES, THE PROVISION OF OR FAILURE TO PROVIDE SERVICES, OR FOR ANY INFORMATION, SOFTWARE, PRODUCTS, SERVICES AND RELATED GRAPHICS OBTAINED THROUGH THIS SITE, OR OTHERWISE ARISING OUT OF THE USE OF THIS SITE, WHETHER BASED ON CONTRACT, TORT, NEGLIGENCE, STRICT LIABILITY OR OTHERWISE, EVEN IF WE OR ANY OF OUR SUPPLIERS HAS BEEN ADVISED OF THE POSSIBILITY OF DAMAGES. BECAUSE SOME STATES/JURISDICTIONS DO NOT ALLOW THE EXCLUSION OR LIMITATION OF LIABILITY FOR CONSEQUENTIAL OR INCIDENTAL DAMAGES, THE ABOVE LIMITATION MAY NOT APPLY TO YOU. IF YOU ARE DISSATISFIED WITH ANY PORTION OF THIS SITE, OR WITH ANY OF THESE TERMS OF USE, YOUR SOLE AND EXCLUSIVE REMEDY IS TO DISCONTINUE USING THIS SITE.',
          },
        },
        { type: 'header', data: { text: 'Copyright and Trademark Notices', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: 'All contents of this website are Copyright © 2023 Tebra Technologies, Inc. All Rights Reserved. All logos are trademarks and service marks of Tebra Technologies, Inc. All other trademarks, service marks and logos used in this Site are the property of their respective owners.',
          },
        },
        { type: 'header', data: { text: 'Trademarks', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: 'The names of actual companies and products mentioned herein may be the trademarks of their respective owners. The example companies, organizations, products, people and events depicted herein are fictitious. No association with any real company, organization, product, person, or event is intended or should be inferred. Any rights not expressly granted herein are reserved.',
          },
        },
        { type: 'header', data: { text: 'Notices', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: 'Please contact us by phone at <a href="tel:4694420202">469-442-0202</a> or by mail at 7429 Las Colinas Blvd, Ste 101, Irving, TX 75063.',
          },
        },
      ],
    }),
  },

  'accessibility-notice': {
    slug: 'accessibility-notice',
    title: 'Website Accessibility Statement',
    subtitle:
      'Our commitment to digital inclusion and WCAG 2.2 Level AA accessibility across tppcare.com.',
    effectiveDate: '2025-01-01',
    metaTitle: 'Accessibility Notice | Texas Primary & Pediatric Care',
    metaDescription:
      'Read the Website Accessibility Statement for tppcare.com, including WCAG 2.2 Level AA conformance, assistive technology support, and accessibility feedback options.',
    content: JSON.stringify({
      blocks: [
        { type: 'header', data: { text: 'We Value Digital Inclusion', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: 'In our effort to help provide a fully accessible and optimized experience for our website visitors, tppcare.com has taken careful measures to help ensure an enhanced user experience, whether the website visitor is using assistive technologies such as a screen reader, magnifier, or other assistive technology to access the website.',
          },
        },
        {
          type: 'paragraph',
          data: {
            text: 'This website is monitored and tested by <a href="https://www.audioeye.com/" target="_blank" rel="noopener noreferrer">AudioEye</a>, a third-party provider of Web Accessibility testing and monitoring. Results of automated testing are reported to tppcare.com in the AudioEye platform. Further, to the extent tppcare.com engages AudioEye for expert review, remediation and user testing by people with disabilities, AudioEye either remediates discovered issues or provides a Source Feedback Report (SFR) for tppcare.com to remediate the issue. Finally, AudioEye continually improves and refines its existing solutions.',
          },
        },
        { type: 'header', data: { text: 'AudioEye Trusted Certification', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: 'The Trusted by AudioEye badge represents a commitment to accessibility and digital inclusion. The AudioEye certification process involves automatic and, if applicable, expert review, remediation and user testing to increase conformance with Web Content Accessibility Guidelines (WCAG) 2.2, Level AA Success Criteria. AudioEye and tppcare.com continue to collaborate in an ongoing effort to help maintain conformance with the success criteria and help provide an accessible user experience for all website visitors.',
          },
        },
        {
          type: 'paragraph',
          data: {
            text: 'AudioEye certifies that tppcare.com has engaged AudioEye to help tppcare.com conform with WCAG 2.2 Level AA Success Criteria.',
          },
        },
        {
          type: 'paragraph',
          data: {
            text: 'AudioEye uses the following web browsers and web-based assistive technologies in testing its solutions:',
          },
        },
        {
          type: 'list',
          data: {
            style: 'unordered',
            items: [
              'The most recent and immediately prior two versions of any desktop standards-compliant web browser that represents over 5% market share.',
              'Web-Based Assistive Technologies such as screen readers (i.e., JAWS, NVDA, and VoiceOver), magnification, voice dictation, and keyboard-only navigation generally favored by the disability community.',
            ],
          },
        },
        { type: 'header', data: { text: 'Web Accessibility Guidelines', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: 'Please see more information about <a href="https://www.audioeye.com/wcag-compliance" target="_blank" rel="noopener noreferrer">WCAG compliance</a>.',
          },
        },
        { type: 'header', data: { text: 'Improving the User Experience for Everyone', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: 'tppcare.com has leveraged the Web Content Accessibility Guidelines (WCAG) 2.2 as reference to help ensure the web content made available from this website is more accessible for individuals with disabilities and user-friendly for everyone. These globally recognized best practices (as recommended by the World Wide Web Consortium) consist of three levels of accessibility measurement (A, AA, and AAA). AudioEye references Level AA of these guidelines in helping provide accessibility.',
          },
        },
        { type: 'header', data: { text: 'Related Links', level: 3 } },
        {
          type: 'list',
          data: {
            style: 'unordered',
            items: [
              '<a href="https://www.w3.org/WAI/" target="_blank" rel="noopener noreferrer">Web Accessibility Initiative (WAI)</a>',
            ],
          },
        },
        { type: 'header', data: { text: 'Feedback', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: 'Notice an accessibility barrier? AudioEye is available to assist website visitors with any issues accessing content and the various services and functions made available across tppcare.com. Website visitors are encouraged to engage with the Help Desk to report and troubleshoot web accessibility related issues.',
          },
        },
        { type: 'header', data: { text: 'The AudioEye Accessibility Help Desk', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: 'In addition to the above-mentioned techniques and strategies, we have provided the AudioEye Accessibility Help Desk that allows website visitors to report accessibility issues. The Help Desk also provides personalization tools that allow website visitors to customize their user experience. If the AudioEye Accessibility Help Desk is not enabled by default, users can enable it via the Accessibility button on any page of this website.',
          },
        },
        { type: 'header', data: { text: 'Core Features of AudioEye Accessibility Help Desk', level: 3 } },
        {
          type: 'list',
          data: {
            style: 'unordered',
            items: [
              '<b>AudioEye Help Desk:</b> Users can report accessibility and usability-related issues.',
              '<b>Personalization Tools:</b> The personalization tools can be used to customize the visual display of the website.',
              '<b>Page Elements Navigation:</b> Users can navigate easily through any page by element or content hierarchy.',
            ],
          },
        },
        { type: 'header', data: { text: 'Third-Party Sites', level: 2 } },
        {
          type: 'paragraph',
          data: {
            text: "Throughout this website, we may make use of different third-party websites such as Facebook, Google Maps, X (formerly known as Twitter), LinkedIn, Instagram, and YouTube to spread news and information about tppcare.com's products and services. These websites, which are not controlled by tppcare.com, may present challenges for individuals with disabilities that we are not able to control or remedy. As made publicly available, here are the Accessibility Policies provided from these third-party websites:",
          },
        },
        {
          type: 'list',
          data: {
            style: 'unordered',
            items: [
              '<a href="https://www.facebook.com/help/141636465971794/" target="_blank" rel="noopener noreferrer">Facebook Accessibility Policy</a>',
              '<a href="https://support.google.com/maps/answer/6396990" target="_blank" rel="noopener noreferrer">Google Maps Accessibility Policy</a>',
              '<a href="https://help.x.com/en/resources/accessibility" target="_blank" rel="noopener noreferrer">X (formerly known as Twitter) Accessibility Policy</a>',
              '<a href="https://www.linkedin.com/accessibility" target="_blank" rel="noopener noreferrer">LinkedIn Accessibility Policy</a>',
              '<a href="https://help.instagram.com/1178723545597542" target="_blank" rel="noopener noreferrer">Instagram Accessibility Policy</a>',
              '<a href="https://support.google.com/youtube/answer/189278" target="_blank" rel="noopener noreferrer">YouTube Accessibility Policy</a>',
            ],
          },
        },
      ],
    }),
  },
};
