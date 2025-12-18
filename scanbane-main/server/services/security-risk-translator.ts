/**
 * Security Risk Translator Service
 * 
 * This service translates technical security findings into simple, non-technical language
 * that can be easily understood by users without cybersecurity expertise.
 */

import OpenAI from "openai";
import { gdprLogger } from "./gdpr-logger";

// Initialize OpenAI API client
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY || "",
});

// Define types
export type SecurityRiskLevel = 'low' | 'medium' | 'high' | 'critical';

export interface SecurityRisk {
  type: string;
  description: string;
  technicalDetails: string;
  level: SecurityRiskLevel;
  impactedSystems?: string[];
  recommendedActions?: string[];
}

export interface TranslatedRisk {
  originalRisk: SecurityRisk;
  simplifiedDescription: string;
  whatThisMeans: string;
  potentialImpact: string;
  simplifiedActions: string[];
}

export class SecurityRiskTranslator {
  /**
   * Translate a technical security risk into simple language
   * 
   * @param risk The security risk to translate
   * @returns A translated version of the risk in simple language
   */
  public async translateRisk(risk: SecurityRisk): Promise<TranslatedRisk> {
    try {
      // Log the translation request (GDPR compliant)
      gdprLogger.info(
        `Translating security risk: ${risk.type} (${risk.level})`,
        'security-risk-translator'
      );
      
      // Use AI to translate the risk
      const translation = await this.getAITranslation(risk);
      
      // Return the translated risk
      return {
        originalRisk: risk,
        ...translation
      };
    } catch (error) {
      // Log the error (GDPR compliant)
      gdprLogger.error(
        `Error translating security risk: ${error instanceof Error ? error.message : String(error)}`,
        'security-risk-translator'
      );
      
      // Provide a fallback translation
      return this.getFallbackTranslation(risk);
    }
  }
  
  /**
   * Translate a batch of security risks
   * 
   * @param risks Array of security risks to translate
   * @returns Array of translated risks
   */
  public async translateRisks(risks: SecurityRisk[]): Promise<TranslatedRisk[]> {
    // Process all risks in parallel for efficiency
    const translations = await Promise.all(
      risks.map(risk => this.translateRisk(risk))
    );
    
    return translations;
  }
  
  /**
   * Use AI to translate a security risk into simple language
   * 
   * @param risk The security risk to translate
   * @returns AI-generated translation
   */
  private async getAITranslation(risk: SecurityRisk): Promise<Omit<TranslatedRisk, 'originalRisk'>> {
    // Define the prompt for AI
    const prompt = `
    You are a cybersecurity expert who specializes in explaining technical security concepts to non-technical users.
    
    Please translate the following security risk into simple language that can be understood by a non-technical person:
    
    Security Risk Type: ${risk.type}
    Risk Level: ${risk.level}
    Description: ${risk.description}
    Technical Details: ${risk.technicalDetails}
    Impacted Systems: ${risk.impactedSystems ? risk.impactedSystems.join(", ") : "Not specified"}
    Recommended Actions: ${risk.recommendedActions ? risk.recommendedActions.join(", ") : "Not specified"}
    
    Provide a response in the following JSON format:
    {
      "simplifiedDescription": "A brief 1-2 sentence summary of the risk in very simple terms.",
      "whatThisMeans": "A plain language explanation of what this risk means for a non-technical person.",
      "potentialImpact": "What could happen if this risk is not addressed, explained simply.",
      "simplifiedActions": ["List of 2-4 actions in simple language that a non-technical person can understand."]
    }
    
    The simplifiedDescription should be 1-2 sentences maximum. Avoid technical jargon. Use everyday analogies when helpful.
    The whatThisMeans section should explain the risk like you're talking to someone who knows very little about computers.
    The potentialImpact should clearly explain the consequences without being overly alarming.
    The simplifiedActions should be actionable steps that a non-technical person can take or request IT to perform.
    `;

    try {
      // the newest OpenAI model is "gpt-4o" which was released May 13, 2024. do not change this unless explicitly requested by the user
      const response = await openai.chat.completions.create({
        model: "gpt-4o", 
        messages: [
          { role: "system", content: "You are a cybersecurity expert who specializes in explaining technical security concepts to non-technical users." },
          { role: "user", content: prompt }
        ],
        temperature: 0.7,
        response_format: { type: "json_object" }
      });

      // Extract and parse the translation
      const content = response.choices[0].message.content;
      if (content) {
        const parsed = JSON.parse(content);
        return {
          simplifiedDescription: parsed.simplifiedDescription,
          whatThisMeans: parsed.whatThisMeans,
          potentialImpact: parsed.potentialImpact,
          simplifiedActions: parsed.simplifiedActions
        };
      }
      
      throw new Error("AI returned empty response");
    } catch (error) {
      gdprLogger.error(
        `AI translation error: ${error instanceof Error ? error.message : String(error)}`,
        'security-risk-translator'
      );
      
      throw error;
    }
  }
  
  /**
   * Generate a fallback translation when AI translation fails
   * 
   * @param risk The security risk to translate
   * @returns A basic translation
   */
  private getFallbackTranslation(risk: SecurityRisk): TranslatedRisk {
    // Create generic simplified descriptions based on risk level
    let simplifiedDescription = "";
    let whatThisMeans = "";
    let potentialImpact = "";
    let simplifiedActions: string[] = [];
    
    // Generate appropriate content based on risk level
    switch (risk.level) {
      case 'critical':
        simplifiedDescription = `This is a serious security problem that needs immediate attention.`;
        whatThisMeans = `There is a critical security issue that could potentially allow unauthorized access to your systems or data.`;
        potentialImpact = `If not addressed, this could lead to data theft, system damage, or other serious consequences.`;
        simplifiedActions = [
          "Contact your IT security team immediately",
          "Do not use the affected system until it's fixed",
          "Follow any security protocols your organization has for emergencies"
        ];
        break;
        
      case 'high':
        simplifiedDescription = `This is an important security issue that should be addressed soon.`;
        whatThisMeans = `There is a security vulnerability that could potentially be exploited by attackers.`;
        potentialImpact = `This issue could lead to unauthorized access to certain systems or data if not fixed.`;
        simplifiedActions = [
          "Report this issue to your IT department",
          "Be extra cautious when using affected systems",
          "Apply any recommended security updates"
        ];
        break;
        
      case 'medium':
        simplifiedDescription = `This is a moderate security concern that should be addressed.`;
        whatThisMeans = `There is a security weakness that might be exploited under certain conditions.`;
        potentialImpact = `This could potentially allow limited access to some systems or information.`;
        simplifiedActions = [
          "Update any affected software when convenient",
          "Follow security best practices",
          "Monitor for unusual activity"
        ];
        break;
        
      case 'low':
        simplifiedDescription = `This is a minor security concern with limited risk.`;
        whatThisMeans = `There is a minor security issue, but it would be difficult for attackers to exploit.`;
        potentialImpact = `The potential impact is limited and unlikely to cause significant problems.`;
        simplifiedActions = [
          "Address this issue during regular maintenance",
          "Follow standard security practices",
          "Update software when convenient"
        ];
        break;
        
      default:
        simplifiedDescription = `This is a security concern that requires attention.`;
        whatThisMeans = `There is a security issue that should be reviewed.`;
        potentialImpact = `The potential impact depends on specific circumstances.`;
        simplifiedActions = [
          "Consult with IT security about this issue",
          "Follow standard security practices",
          "Stay alert for unusual system behavior"
        ];
    }
    
    return {
      originalRisk: risk,
      simplifiedDescription,
      whatThisMeans,
      potentialImpact,
      simplifiedActions
    };
  }
}

// Export singleton instance
export const securityRiskTranslator = new SecurityRiskTranslator();