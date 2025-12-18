import React from "react";
import "./privacypolicy.css";

const Privacypolicy = () => {
  return (
    <div className="privacypolicy-ctnr">
    <div className="privacy-ctnr">
      <h1>Privacy Policy</h1>
      <h2>1. Introduction</h2>
      <p>
        Welcome to Matrica Networks Private Limited ("Matrica Networks," "we,"
        "us," or "our"). We are committed to protecting your privacy. This
        Privacy Policy explains how we collect, use, disclose, and safeguard
        your information when you use our unified operating system, our
        applications including Psychy Assistant, Psychy Shell IDE, Psychy
        Browser, and Cygnil, and our Cybersecurity as a Service offerings
        (collectively, our "Services"). Please read this Privacy Policy
        carefully. By using our Services, you agree to the collection and use of
        information in accordance with this policy.
      </p>
      <h2>2. Information We Collect</h2>
      <p>
        We collect information that you provide directly to us, information we
        collect automatically when you use our Services, and information we
        collect from other sources.
      </p>
      <h3>2.1. Information You Provide to Us</h3>
      <ul>
        <li>
          <strong>Account Information:</strong> When you register for an account
          or purchase our Services, we may collect your name, email address,
          password, company name, and payment information.
        </li>
        <li>
          <strong>User Content for Analysis (Cygnil):</strong> When you use
          Cygnil to detect threats, you may upload or submit files, images,
          audio, video, URLs, and text from messages or QR codes. This content
          is processed to perform the security analysis.
        </li>
        <li>
          <strong>Voice and Text Commands (Psychy Assistant):</strong> When
          using the online mode of Psychy Assistant, we collect your voice
          commands and their text transcriptions to process your requests.
        </li>
        <li>
          <strong> Support and Communication:</strong> If you contact us for
          support or other inquiries, we will collect the information you
          provide in your communications.
        </li>
      </ul>
      <h3>2.2. Information We Collect Automatically</h3>
      <ul>
        <li>
          <strong>System and Usage Data:</strong> We may collect anonymized or
          pseudonymized data about your device and your use of our Services.
          This includes your IP address (anonymized), device type, hardware
          specifications, operating system version, crash reports, and
          performance metrics. This data is used for service improvement, bug
          fixing, and security monitoring.
        </li>
        <li>
          <strong>Psychy Browser Data: </strong> The Psychy Browser is designed
          for privacy. Your browsing history, cookies, and site data are stored
          locally on your device. We do not track the websites you visit. For
          our integrated search engine, we collect anonymized search queries,
          stripped of personal identifiers, to improve search results. We do not
          log your IP address with your search queries.
        </li>
        <li>
          <strong>Psychy Shell IDE:</strong> Code, scripts, and commands you
          enter into the Psychy Shell IDE are processed locally on your device
          by default. We do not collect or store your proprietary code unless
          you explicitly use a cloud-based feature that requires it, in which
          case we will ask for your consent.
        </li>
      </ul>
      <h3>2.3. Service-Specific Data Collection</h3>
      <ul>
        <li>
          <strong>Psychy Assistant (Online vs. Offline Mode):</strong>
        </li>
        <li>
          <strong>Offline Mode: </strong> When operated in offline mode, all
          voice processing and task automation occur directly on your device. No
          voice data or contextual information is sent to our servers.
        </li>
        <li>
          <strong>Online Mode:</strong> To process complex queries that require
          web access, your voice commands, their transcriptions, and necessary
          contextual data are sent to our secure servers for processing. We take
          steps to anonymize this data where possible.
        </li>
        <li>
          <strong> Cygnil</strong> Submitted content is sent to our servers for
          analysis by our machine learning models. We retain this data in an
          anonymized and aggregated form to train and improve our threat
          detection algorithms. We do not link the content you submit back to
          your personal account in our training datasets.
        </li>
        <li>
          <strong> Cybersecurity as a Service:</strong> For clients using our
          managed security services, we collect system logs, network traffic
          data, and security event information as defined in our separate Master
          Service Agreement (MSA). This data is treated as highly confidential.
        </li>
      </ul>
      <h2>3. How We Use Your Information</h2>
      <p>We use the information we collect for the following purposes:</p>
      <ul>
        <li>
          <strong>To Provide and Maintain Our Services:</strong> To operate,
          secure, and deliver the features you request.
        </li>
        <li>
          <strong>To Improve and Personalize Our Services:</strong> To
          understand how our users interact with our products, to develop new
          features, and to improve our AI models (using anonymized data only).
        </li>
        <li>
          <strong>For Security and Threat Detection:</strong> To analyze
          potential threats with Cygnil, protect against fraud and abuse, and
          enforce our terms of service.
        </li>
        <li>
          <strong>To Communicate With You: </strong>To respond to your
          inquiries, send you administrative information, and provide customer
          support.
        </li>
        <li>
          <strong>For Legal Compliance:</strong> To comply with applicable laws,
          regulations, and legal processes.
        </li>
      </ul>
      <h2>4. How We Share Your Information</h2>
      <p>
        We do not sell your personal information. We may share your information
        in the following limited circumstances:
      </p>
      <ul>
        <li>
          <strong>With Service Providers: </strong>We may share information with
          third-party vendors and service providers who perform services on our
          behalf, such as cloud hosting (e.g., AWS, Google Cloud), payment
          processing, and data analytics. These providers are contractually
          obligated to protect your data and use it only for the purposes we
          specify.
        </li>
        <li>
          <strong>For Legal Reasons: </strong>We may disclose your information
          if we believe it is required by law, subpoena, or other legal process,
          or to protect the rights, property, or safety of Matrica Networks, our users,
          or the public.
        </li>
        <li>
          <strong>In Case of a Business Transfer: I</strong> If Matrica Networks is
          involved in a merger, acquisition, or asset sale, your information may
          be transferred as part of that transaction. We will notify you before
          your information is transferred and becomes subject to a different
          privacy policy.
        </li>
        <li>
          <strong>With Your Consent: </strong>We may share information with
          third parties when we have your explicit consent to do so.
        </li>
      </ul>
      <h2>5. Data Security</h2>
      <p>
        We implement robust technical and organizational measures to protect
        your information from unauthorized access, use, or disclosure. These
        measures include encryption of data in transit (SSL/TLS) and at rest
        (AES−256), access control policies, and regular security audits.
        However, no electronic transmission or storage is 100% secure, and we
        cannot guarantee absolute security.
      </p>
      <h2>6. Data Retention</h2>
      <p>
        We retain your personal information for as long as is necessary to
        provide the Services, comply with our legal obligations, resolve
        disputes, and enforce our agreements. Anonymized data used for research
        and service improvement may be retained for a longer period.
      </p>
      <h2>7.Your Privacy Rights</h2>
      <p>
        Depending on your jurisdiction, you may have the following rights
        regarding your personal information:
      </p>
      <ul>
        <li>
          The right to access, update, or delete the information we have on you.
        </li>
        <li>
          The right to object to our processing of your personal information.
        </li>
        <li>The right to data portability.</li>
        <li>The right to withdraw consent at any time.</li>
        <p>
          To exercise these rights, please contact us at <br />
          <strong>privacy@matricanetworks.com.</strong>
        </p>
      </ul>

      <h2>8. International Data Transfers</h2>
      <p>
        Your information may be transferred to and maintained on computers
        located outside of your state, province, country, or other governmental
        jurisdiction where the data protection laws may differ. We will take all
        steps reasonably necessary to ensure that your data is treated securely
        and in accordance with this Privacy Policy.
      </p>
      <h2>9. Children's Privacy</h2>
      <p>
        Our Services are not intended for use by anyone under the age of 16. We
        do not knowingly collect personally identifiable information from
        children. If we become aware that we have collected such information, we
        will take steps to delete it.
      </p>
      <h2>10. Changes to This Privacy Policy</h2>
      <p>
        We may update our Privacy Policy from time to time. We will notify you
        of any changes by posting the new Privacy Policy on this page and
        updating the "Effective Date." You are advised to review this Privacy
        Policy periodically for any changes.
      </p>
      <h2>11. Contact Us</h2>
      <p>
        If you have any questions about this Privacy Policy, please contact us:
        <br />
        Matrica Networks Private Limited <br /> Registered Office : #259, 27th
        cross, 14th main, BSK II Stage, Bengaluru - 560070 <br />
        Branch Office : #745, 15th main, 18th cross, BSK II Stage, Bengaluru -
        560070 <br />
        Karnataka, India <br /> Email: legal@matricanetworks.com
      </p>
      <p>
        <strong>Effective Date:</strong> September 16, 2025
      </p>
    </div>
    </div>
  );
};

export default Privacypolicy;
