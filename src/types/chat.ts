export type MessageSender = 'Ravi' | 'Me';

export interface ChatMessage {
  id: string;
  sender: MessageSender;
  englishText: string;
  teluguText?: string;
  timestamp: string;
  showTelugu: boolean;
  isNew?: boolean;
}
