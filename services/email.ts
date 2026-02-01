import { FurnitureRequest } from '../types';
import { StorageService } from './storage';

/**
 * HIDDEN EMAIL DELIVERY MODULE
 * This service communicates with a hypothetical backend API to send emails
 * securely without exposing SMTP credentials to the client.
 */
export const EmailBackendService = {
  sendEnquiryNotification: async (request: FurnitureRequest): Promise<boolean> => {
    try {
      // In a production environment, this would be a POST request to a secure backend endpoint
      // e.g., await fetch('https://api.vellasfurnitures.com/v1/notify', { ... });
      
      console.log(`[HIDDEN MODULE] Preparing email for phaltaktechnologies@gmail.com...`);
      console.log(`Subject: Vellas Furnitures Enquiry — ${request.furnitureType} — ${request.name} — ${new Date(request.timestamp).toLocaleDateString()}`);
      
      if (request.voiceRecording) {
        console.log(`[HIDDEN MODULE] Audio attachment detected (${Math.round(request.voiceRecording.length / 1024)} KB).`);
      }

      // Simulate network latency for the backend job
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      // Mocking successful dispatch
      StorageService.updateEmailStatus(request.id, 'SENT');
      console.log(`[HIDDEN MODULE] Email status: SENT`);
      return true;
    } catch (error) {
      console.error(`[HIDDEN MODULE] Email delivery failed:`, error);
      StorageService.updateEmailStatus(request.id, 'FAILED');
      return false;
    }
  }
};